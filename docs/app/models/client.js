// Only public browser configuration belongs here. Authorization is checked in Postgres.
const config = {
    SUPABASE_URL: 'https://ksqxnocxxdpdvxlremdd.supabase.co',
    SUPABASE_ANON_KEY: 'sb_publishable_qcajm3zJQIOSmEzqDZetQA_L4FyUqC_',
    STORAGE_BUCKET: 'portfolio-images',
};

export const storageBucket = config.STORAGE_BUCKET;

const storageKey = 'rifan-portfolio-session-v2';

export async function endSession(client) {
    try {
        const { error } = await client.auth.signOut({ scope: 'local' });
        if (error) console.warn('Sesi lokal dihapus. Pencabutan sesi server belum terkonfirmasi.');
    } finally {
        sessionStorage.removeItem(storageKey);
        localStorage.removeItem(storageKey);
        localStorage.removeItem('rifan-remember');
    }
}

export function createClient() {
    if (!window.supabase) return null;
    // PKCE verifier must survive opening the recovery email in another tab.
    const storage = {
        getItem(key) {
            return sessionStorage.getItem(key) ?? localStorage.getItem(key);
        },
        setItem(key, value) {
            const persistent = key !== storageKey || localStorage.getItem('rifan-remember') === '1';
            (persistent ? sessionStorage : localStorage).removeItem(key);
            (persistent ? localStorage : sessionStorage).setItem(key, value);
        },
        removeItem(key) {
            sessionStorage.removeItem(key);
            localStorage.removeItem(key);
        }
    };
    return window.supabase.createClient(config.SUPABASE_URL, config.SUPABASE_ANON_KEY, {
        auth: { storageKey, storage, detectSessionInUrl: false, flowType: 'pkce' }
    });
}

// Only the PKCE verifier needs to survive opening the email in a second tab.
// Keep the recovery session separate from the normal dashboard session.
export function createRecoveryClient() {
    if (!window.supabase) return null;
    const memory = new Map();
    const storage = {
        getItem(key) {
            return key.endsWith('-code-verifier') ? localStorage.getItem(key) : memory.get(key) ?? null;
        },
        setItem(key, value) {
            if (key.endsWith('-code-verifier')) localStorage.setItem(key, value);
            else memory.set(key, value);
        },
        removeItem(key) {
            if (key.endsWith('-code-verifier')) localStorage.removeItem(key);
            else memory.delete(key);
        }
    };
    return window.supabase.createClient(config.SUPABASE_URL, config.SUPABASE_ANON_KEY, {
        auth: {
            storageKey: 'rifan-portfolio-recovery-v1', storage,
            detectSessionInUrl: false, autoRefreshToken: false, flowType: 'pkce'
        }
    });
}

export async function getAdmin(client) {
    if (!client) return null;
    const { data: session } = await client.auth.getSession();
    if (!session.session) return null;
    const { data, error } = await client.auth.getUser();
    if (error || !data.user) return null;
    const permission = await client.rpc('is_portfolio_admin');
    return !permission.error && permission.data === true ? data.user : null;
}
