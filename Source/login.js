// ================= STANDALONE ENCRYPTED ADMIN LOGIN CONTROLLER =================
(function () {
    function getConfig() {
        return window.PORTFOLIO_CONFIG || {
            SUPABASE_URL: '',
            SUPABASE_ANON_KEY: '',
            ADMIN_EMAIL: 'rifanahmad1457@gmail.com'
        };
    }

    function isAdminEmail(email) {
        if (!email) return false;
        const expected = (getConfig().ADMIN_EMAIL || '').trim().toLowerCase();
        return email.trim().toLowerCase() === expected;
    }

    function createClient() {
        const cfg = getConfig();
        if (!window.supabase || !cfg.SUPABASE_URL || !cfg.SUPABASE_ANON_KEY) return null;
        try {
            const cleanUrl = cfg.SUPABASE_URL.replace(/\/rest\/v1\/?$/i, '').replace(/\/+$/, '');
            return window.supabase.createClient(cleanUrl, cfg.SUPABASE_ANON_KEY);
        } catch (e) {
            return null;
        }
    }

    const supabaseClient = createClient();
    const adminDashboardUrl = new URL('../../admin/', window.location.href).href;

    const formEl = document.getElementById('adminLoginForm');
    const emailInput = document.getElementById('loginEmail');
    const passwordInput = document.getElementById('loginPassword');
    const rememberInput = document.getElementById('rememberMe');
    const togglePwdBtn = document.getElementById('togglePasswordBtn');
    const forgotBtn = document.getElementById('forgotPasswordBtn');
    const submitBtn = document.getElementById('loginSubmitBtn');
    const feedbackEl = document.getElementById('loginFeedback');
    const activeSessionBox = document.getElementById('activeSessionBox');
    const activeSessionEmailEl = document.getElementById('activeSessionEmail');
    const continueDashboardBtn = document.getElementById('continueDashboardBtn');
    const switchAccountLogoutBtn = document.getElementById('switchAccountLogoutBtn');

    function showFeedback(message, type = 'error') {
        if (!feedbackEl) return;
        feedbackEl.textContent = message;
        feedbackEl.classList.remove('hidden', 'error', 'success');
        feedbackEl.classList.add(type);
    }

    function clearFeedback() {
        if (!feedbackEl) return;
        feedbackEl.classList.add('hidden');
        feedbackEl.textContent = '';
    }

    async function redirectToAdminDashboard(adminEmail, remember) {
        if (window.RifanCryptoAuth) {
            await window.RifanCryptoAuth.createEncryptedHandoff(adminEmail);
            sessionStorage.setItem(window.RifanCryptoAuth.AUTH_KEYS.ADMIN_ACTIVE, '1');
            localStorage.setItem(
                window.RifanCryptoAuth.AUTH_KEYS.REMEMBER,
                remember ? '1' : '0'
            );
        }
        window.location.replace(adminDashboardUrl);
    }

    async function checkExistingAdminSession() {
        if (!supabaseClient) return;
        try {
            const { data } = await supabaseClient.auth.getUser();
            const user = data ? data.user : null;
            if (user && isAdminEmail(user.email)) {
                if (activeSessionBox && formEl) {
                    activeSessionEmailEl.textContent = user.email;
                    activeSessionBox.classList.remove('hidden');
                    formEl.classList.add('hidden');
                }
            }
        } catch (e) {
            // Keep login form visible
        }
    }

    if (togglePwdBtn && passwordInput) {
        togglePwdBtn.addEventListener('click', () => {
            const openEye = togglePwdBtn.querySelector('.icon-eye-open');
            const closedEye = togglePwdBtn.querySelector('.icon-eye-closed');
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                openEye?.classList.add('hidden');
                closedEye?.classList.remove('hidden');
            } else {
                passwordInput.type = 'password';
                openEye?.classList.remove('hidden');
                closedEye?.classList.add('hidden');
            }
        });
    }

    if (forgotBtn) {
        forgotBtn.addEventListener('click', async () => {
            clearFeedback();
            const email = (emailInput?.value || '').trim();
            if (!supabaseClient) {
                showFeedback('Koneksi autentikasi terenkripsi sedang offline. Coba lagi nanti.');
                return;
            }
            if (!email) {
                showFeedback('Masukkan alamat email admin terlebih dahulu untuk reset password.');
                emailInput?.focus();
                return;
            }
            if (!isAdminEmail(email)) {
                showFeedback('Email tersebut bukan email admin terdaftar.');
                return;
            }
            const { error } = await supabaseClient.auth.resetPasswordForEmail(email, {
                redirectTo: window.location.href.split('#')[0].split('?')[0]
            });
            if (error) {
                showFeedback(`Gagal mengirim link reset: ${error.message}`);
            } else {
                showFeedback(`Link reset password telah dikirim ke ${email}.`, 'success');
            }
        });
    }

    if (formEl) {
        formEl.addEventListener('submit', async (event) => {
            event.preventDefault();
            clearFeedback();

            const email = (emailInput?.value || '').trim().toLowerCase();
            const password = passwordInput ? passwordInput.value : '';
            const remember = rememberInput ? rememberInput.checked : true;

            if (!email || !password) {
                showFeedback('Email dan password wajib diisi.');
                return;
            }

            if (!supabaseClient) {
                showFeedback('Layanan autentikasi Supabase tidak tersedia. Pastikan koneksi internet aktif.');
                return;
            }

            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Memverifikasi...';
            }

            try {
                const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
                if (error || !data || !data.user) {
                    showFeedback(error?.message || 'Login gagal. Periksa kembali email dan password Anda.');
                    return;
                }

                if (!isAdminEmail(data.user.email)) {
                    await supabaseClient.auth.signOut();
                    if (window.RifanCryptoAuth) window.RifanCryptoAuth.clearAdminAuthFlags();
                    showFeedback('Akses ditolak: akun ini tidak memiliki izin Admin.');
                    return;
                }

                await redirectToAdminDashboard(data.user.email, remember);
            } catch (err) {
                showFeedback('Terjadi gangguan koneksi saat proses autentikasi terenkripsi.');
            } finally {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = 'Login';
                }
            }
        });
    }

    if (continueDashboardBtn) {
        continueDashboardBtn.addEventListener('click', async () => {
            if (!supabaseClient) return;
            const { data } = await supabaseClient.auth.getUser();
            const user = data ? data.user : null;
            if (user && isAdminEmail(user.email)) {
                await redirectToAdminDashboard(user.email, true);
            } else {
                activeSessionBox?.classList.add('hidden');
                formEl?.classList.remove('hidden');
            }
        });
    }

    if (switchAccountLogoutBtn) {
        switchAccountLogoutBtn.addEventListener('click', async () => {
            if (supabaseClient) {
                await supabaseClient.auth.signOut();
            }
            if (window.RifanCryptoAuth) {
                window.RifanCryptoAuth.clearAdminAuthFlags();
            }
            activeSessionBox?.classList.add('hidden');
            formEl?.classList.remove('hidden');
            clearFeedback();
        });
    }

    checkExistingAdminSession();
})();
