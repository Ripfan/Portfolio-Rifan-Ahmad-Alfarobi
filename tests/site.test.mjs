import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { imageUrl, resolveAssetUrl, DEFAULT_PORTFOLIO_DATA } from '../docs/app/models/portfolio.js';
import { savePassword, validatePassword } from '../docs/app/models/password.js';
import { getAdmin } from '../docs/app/models/client.js';
import { uploadImageToSupabase } from '../docs/app/models/admin.js';
import { escapeHtml } from '../docs/app/views/html.js';

const root = fileURLToPath(new URL('../docs/', import.meta.url));
const entries = readdirSync(root, { recursive: true, withFileTypes: true });
const files = entries.filter(e => e.isFile()).map(e => join(e.parentPath, e.name));
const read = path => readFileSync(path, 'utf8');

test('Folder publik hanya berisi aset situs dan setiap direktori memiliki indeks', () => {
    for (const entry of entries) {
        const path = join(entry.parentPath, entry.name);
        if (entry.isDirectory()) assert.ok(existsSync(join(path, 'index.html')), path);
        else assert.match(path, /(?:\.nojekyll|\.(?:css|js|html|txt|pdf|webp|svg))$/i);
    }
    assert.ok(!existsSync(join(root, 'Source')));
});

test('Tautan HTML, CSS dan impor modul lokal tetap relatif dan valid', () => {
    for (const file of files.filter(f => /\.(?:css|html|js)$/.test(f))) {
        const pattern = file.endsWith('.css') ? /url\(['"]?([^'")]+)/g
            : file.endsWith('.js') ? /import .*? from ['"]([^'"]+)/g : /(?:href|src)="([^"]+)"/g;
        for (const [, link] of read(file).matchAll(pattern)) {
            if (/^(https:|#)/.test(link)) continue;
            assert.ok(!link.startsWith('/'), link);
            const path = resolve(dirname(file), decodeURIComponent(link.split('?')[0]));
            assert.ok(path.startsWith(root) && existsSync(path), path);
        }
    }
    for (const { icon, img } of [...DEFAULT_PORTFOLIO_DATA.skills, ...DEFAULT_PORTFOLIO_DATA.projects]) {
        const asset = resolveAssetUrl(icon || img);
        assert.ok(asset && existsSync(join(root, asset)), icon || img);
    }
});

test('Tidak ada rujukan URL login, kunci privat atau handler inline pada situs', () => {
    for (const file of files.filter(f => /\.(?:js|html|txt)$/.test(f))) {
        const source = read(file);
        assert.doesNotMatch(source, /login\/login-admin|ADMIN_EMAIL|service_role|sb_secret_|on(?:click|submit|change|input|error)="|unsafe-inline/i);
        if (source.includes('type="module"')) {
            assert.match(source, /Content-Security-Policy/);
            assert.match(source, /integrity="sha384-/);
        }
    }
});

test('Model tetap membaca gambar lama dan hanya menerima jalur gambar lokal atau HTTPS', () => {
    assert.equal(resolveAssetUrl('Source/poto/ripfan.webp'), 'assets/images/ripfan.webp');
    assert.equal(fileURLToPath(imageUrl('Source/poto/ripfan.webp')), join(root, 'assets/images/ripfan.webp'));
    assert.equal(resolveAssetUrl('https://example.test/img.png'), 'https://example.test/img.png');
    for (const path of ['http://example.test/x.jpg','data:text/plain,x','../index.html','assets/images/../index.html']) {
        assert.equal(resolveAssetUrl(path), '');
    }
    assert.equal(escapeHtml("Rifan's & <friends>"), 'Rifan&#39;s &amp; &lt;friends&gt;');
});

test('Akses admin perlu sesi, pengguna valid dan izin eksplisit dari database', async () => {
    const user = { id: 'local' };
    const client = {
        auth: { getSession: async () => ({ data: { session: null } }), getUser: async () => ({ data: { user } }) },
        rpc: async () => ({ data: false })
    };
    assert.equal(await getAdmin(null), null);
    assert.equal(await getAdmin(client), null);
    client.auth.getSession = async () => ({ data: { session: { user } } });
    assert.equal(await getAdmin(client), null);
    client.rpc = async () => ({ error: {}, data: true });
    assert.equal(await getAdmin(client), null);
    client.rpc = async (name) => ({ data: name === 'is_portfolio_admin' });
    assert.equal(await getAdmin(client), user);
    client.auth.getUser = async () => ({ error: {}, data: {} });
    assert.equal(await getAdmin(client), null);
});

test('Batas unggah diperiksa sebelum menghubungi Storage', async () => {
    await assert.rejects(uploadImageToSupabase({}, { type: 'image/svg+xml', size: 100 }), /JPEG/);
    await assert.rejects(uploadImageToSupabase({}, { type: 'image/png', size: 10485761 }), /10 MB/);
});

test('Konfirmasi dan panjang kata sandi diperiksa tanpa mengubah karakter pengguna', () => {
    assert.ok(validatePassword('singkat', 'singkat'));
    assert.ok(validatePassword('            ', '            '));
    assert.ok(validatePassword('contoh-panjang', 'contoh-lainnya'));
    assert.ok(validatePassword('contoh-panjang', 'contoh-panjang', 'contoh-panjang'));
    assert.equal(validatePassword(' contoh-panjang ', ' contoh-panjang '), '');
});

function passwordFixture() {
    const user = { id: 'u1', email: 'user@example.test' };
    const calls = [];
    const client = {
        rpc: async () => ({ data: true }),
        auth: {
            getSession: async () => ({ data: { session: { user } } }),
            getUser: async () => ({ data: { user } }),
            signInWithPassword: async ({ password }) => password === 'old-test-value'
                ? { data: { user } } : { error: { code: 'invalid_credentials' } },
            updateUser: async (values) => { calls.push(values); return { error: null }; }
        }
    };
    return { client, calls };
}

test('Ganti kata sandi memverifikasi akun dan kata sandi lama sebelum mengirim perubahan', async () => {
    const { client, calls } = passwordFixture();
    const save = account => savePassword(client, 'new-test-value', 'new-test-value', account);
    assert.ok(await save({ id: 'different', current: 'old-test-value' }));
    assert.ok(await save({ id: 'u1', current: 'incorrect' }));
    assert.equal(calls.length, 0);
    assert.equal(await save({ id: 'u1', current: 'old-test-value' }), '');
    assert.deepEqual(calls, [{ password: 'new-test-value', current_password: 'old-test-value' }]);
});

test('Pemulihan hanya mengirim kata sandi baru setelah verifikasi admin', async () => {
    const { client, calls } = passwordFixture();
    const save = () => savePassword(client, 'new-test-value', 'new-test-value');
    assert.equal(await save(), '');
    client.rpc = async () => ({ data: false });
    assert.ok(await save());
    assert.deepEqual(calls, [{ password: 'new-test-value' }]);
});
