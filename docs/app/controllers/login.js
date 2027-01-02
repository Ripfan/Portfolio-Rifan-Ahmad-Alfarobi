import { createClient, createRecoveryClient, getAdmin, endSession } from '../models/client.js';
import { savePassword } from '../models/password.js';

const client = createClient();
const recoveryClient = createRecoveryClient();
const get = (id) => document.getElementById(id);
const form = get('adminLoginForm');
const recovery = get('recoveryForm');
const request = get('requestForm');
const activeSession = get('activeSessionBox');
const email = get('loginEmail');
const password = get('loginPassword');
const feedback = get('loginFeedback');
const dashboard = new URL('../../admin/', location.href);
const denied = 'Tidak dapat masuk. Periksa akun atau hubungi pengelola situs.';

function message(text, type = 'error') {
    feedback.className = 'login-feedback ' + type;
    feedback.textContent = text;
}

const headings = new Map([
    [form, ['Masuk', 'Gunakan akun admin portofolio.']],
    [activeSession, ['Selamat datang', 'Lanjutkan dengan akun ini atau ganti akun.']],
    [request, ['Lupa kata sandi?', 'Buka tautan pemulihan di browser dan perangkat yang sama.']],
    [recovery, ['Atur kata sandi', 'Gunakan minimal 12 karakter untuk kata sandi baru.']]
]);

function show(panel) {
    const [title, description] = headings.get(panel);
    document.querySelector('.login-heading h1').textContent = title;
    document.querySelector('.login-heading p').textContent = description;
    for (const el of headings.keys()) el.classList.toggle('hidden', panel !== el);
    feedback.classList.add('hidden');
}

async function signOut() {
    await endSession(client);
    form.reset();
    recovery.reset();
    show(form);
}

async function continueToDashboard() {
    if (await getAdmin(client)) {
        location.replace(dashboard);
        return;
    }
    await signOut();
    message(denied);
}

get('togglePasswordBtn').addEventListener('click', () => {
    const reveal = password.type === 'password';
    password.type = reveal ? 'text' : 'password';
    document.querySelector('.icon-eye-open').classList.toggle('hidden', reveal);
    document.querySelector('.icon-eye-closed').classList.toggle('hidden', !reveal);
});

form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!client) return message('Layanan login tidak tersedia.');
    const button = get('loginSubmitBtn');
    button.disabled = true;
    try {
        localStorage.setItem('rifan-remember', get('rememberMe').checked ? '1' : '0');
        const result = await client.auth.signInWithPassword({
            email: email.value.trim(), password: password.value
        });
        if (result.error) return message(denied);
        await continueToDashboard();
    } catch {
        message(denied);
    } finally {
        password.value = '';
        button.disabled = false;
    }
});

get('continueDashboardBtn').addEventListener('click', () => continueToDashboard().catch(() => message(denied)));
get('switchAccountLogoutBtn').addEventListener('click', signOut);
function openRequest() {
    password.value = '';
    get('recoveryEmail').value = email.value;
    show(request);
    get('recoveryEmail').focus();
}

get('forgotPasswordBtn').addEventListener('click', openRequest);
get('backToLogin').addEventListener('click', () => {
    email.value = get('recoveryEmail').value;
    show(form);
    email.focus();
});

request.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!recoveryClient) return message('Layanan pemulihan tidak tersedia.');
    const button = get('sendRecovery');
    button.disabled = true;
    feedback.classList.add('hidden');
    try {
        const { error } = await recoveryClient.auth.resetPasswordForEmail(get('recoveryEmail').value.trim(), {
            redirectTo: new URL('./', location.href).href
        });
        if (error?.status === 429) return message('Terlalu banyak permintaan. Tunggu sebelum mencoba lagi.');
        if (error) return message('Permintaan pemulihan gagal. Coba lagi nanti.');
        message('Jika email terdaftar, periksa kotak masuk dan spam. Gunakan tautan terbaru.', 'success');
        button.textContent = 'Kirim ulang tautan';
    } catch {
        message('Layanan pemulihan tidak tersedia.');
    } finally {
        button.disabled = false;
    }
});

function revealNewPasswords() {
    for (const id of ['newPassword', 'confirmPassword']) {
        get(id).type = get('showNewPasswords').checked ? 'text' : 'password';
    }
}
get('showNewPasswords').addEventListener('change', revealNewPasswords);

async function closeRecovery() {
    recovery.reset();
    revealNewPasswords();
    try {
        await recoveryClient.auth.signOut({ scope: 'local' });
    } finally {
        show(form);
        email.focus();
    }
}

get('cancelRecovery').addEventListener('click', closeRecovery);
recovery.addEventListener('submit', async (event) => {
    event.preventDefault();
    const button = recovery.querySelector('[type=submit]');
    button.disabled = true;
    get('cancelRecovery').disabled = true;
    try {
        const issue = await savePassword(recoveryClient, get('newPassword').value, get('confirmPassword').value);
        if (issue) return message(issue);
        await closeRecovery();
        message('Kata sandi diperbarui. Silakan masuk kembali.', 'success');
    } catch {
        message('Periksa koneksi atau minta tautan pemulihan baru.');
    } finally {
        button.disabled = false;
        get('cancelRecovery').disabled = false;
    }
});

async function initialize() {
    const query = new URLSearchParams(location.search);
    const fragment = new URLSearchParams(location.hash.slice(1));
    const code = query.get('code');
    if (location.search || location.hash) history.replaceState(null, '', location.pathname);
    if (!client) return message('Layanan login tidak tersedia.');
    if (code || query.has('error') || fragment.has('error')) {
        const invalid = 'Tautan tidak berlaku atau sudah kedaluwarsa. Minta tautan baru dari browser ini.';
        show(request);
        if (!code) return message(invalid);
        get('sendRecovery').disabled = true;
        get('backToLogin').disabled = true;
        try {
            const { data, error } = await recoveryClient.auth.exchangeCodeForSession(code);
            if (error || data.redirectType !== 'recovery' || !await getAdmin(recoveryClient)) {
                if (!error) await recoveryClient.auth.signOut({ scope: 'local' });
                return message(invalid);
            }
            show(recovery);
            get('newPassword').focus();
        } catch {
            message(invalid);
        } finally {
            get('sendRecovery').disabled = false;
            get('backToLogin').disabled = false;
        }
        return;
    }
    const user = await getAdmin(client);
    if (user) {
        get('activeSessionEmail').textContent = user.email;
        show(activeSession);
    }
}

window.addEventListener('hashchange', () => {
    if (new URLSearchParams(location.hash.slice(1)).has('error')) {
        initialize().catch(() => message(denied));
    }
});
initialize().catch(() => message(denied));
