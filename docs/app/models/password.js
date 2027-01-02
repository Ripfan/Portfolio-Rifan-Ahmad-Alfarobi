import { getAdmin } from './client.js';

export function validatePassword(password, confirmation, current) {
    if (password.length < 12 || !password.trim()) return 'Gunakan setidaknya 12 karakter.';
    if (password !== confirmation) return 'Konfirmasi kata sandi belum cocok.';
    if (password === current) return 'Pilih kata sandi yang berbeda dari sebelumnya.';
    return '';
}

function updateError(error) {
    if (error.status === 429) return 'Terlalu banyak percobaan. Coba lagi nanti.';
    switch (error.code) {
        case 'same_password': return 'Pilih kata sandi yang berbeda dari sebelumnya.';
        case 'weak_password': return 'Kata sandi belum memenuhi ketentuan keamanan Supabase.';
        case 'reauthentication_needed':
        case 'session_expired': return 'Sesi berakhir. Masuk kembali atau minta tautan baru.';
        default: return 'Kata sandi belum diperbarui. Periksa koneksi dan coba lagi.';
    }
}

// Recovery uses a dedicated client after the one-time link has been verified.
export async function savePassword(client, password, confirmation, account = null) {
    const validation = validatePassword(password, confirmation, account?.current);
    if (validation) return validation;
    const admin = await getAdmin(client);
    if (!admin || (account && admin.id !== account.id)) return 'Sesi admin tidak valid. Silakan masuk kembali.';
    const values = { password };
    if (account) {
        if (!account.current) return 'Masukkan kata sandi saat ini.';
        // Reauthenticate even if the server does not require current_password.
        const { data, error } = await client.auth.signInWithPassword({
            email: admin.email, password: account.current
        });
        if (error?.code === 'invalid_credentials') return 'Kata sandi saat ini salah.';
        if (error) return updateError(error);
        if (data.user?.id !== admin.id) return 'Tidak dapat memverifikasi akun admin.';
        values.current_password = account.current;
    }
    const { error } = await client.auth.updateUser(values);
    return error ? updateError(error) : '';
}
