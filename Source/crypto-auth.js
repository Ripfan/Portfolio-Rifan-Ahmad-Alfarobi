// ================= SHARED CRYPTO & ENCRYPTED SESSION HANDOFF =================
(function (global) {
    const AUTH_KEYS = {
        HANDOFF: 'rifan_admin_handoff_v1',
        OAUTH_PENDING: 'rifan_admin_oauth_pending',
        ADMIN_ACTIVE: 'rifan_admin_session_active',
        REMEMBER: 'rifan_admin_remember'
    };

    const HANDOFF_TTL_MS = 180 * 1000;

    function sha256FallbackHex(str) {
        const utf8 = unescape(encodeURIComponent(str));
        const bytes = [];
        for (let i = 0; i < utf8.length; i++) bytes.push(utf8.charCodeAt(i));

        const K = [
            0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
            0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
            0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
            0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
            0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
            0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
            0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
            0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
        ];
        const H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
        const bitLen = bytes.length * 8;
        bytes.push(0x80);
        while ((bytes.length % 64) !== 56) bytes.push(0);
        const hi = Math.floor(bitLen / 0x100000000);
        const lo = bitLen >>> 0;
        bytes.push((hi >>> 24) & 255, (hi >>> 16) & 255, (hi >>> 8) & 255, hi & 255);
        bytes.push((lo >>> 24) & 255, (lo >>> 16) & 255, (lo >>> 8) & 255, lo & 255);

        const rotr = (n, x) => (x >>> n) | (x << (32 - n));
        for (let i = 0; i < bytes.length; i += 64) {
            const w = new Array(64);
            for (let t = 0; t < 16; t++) {
                const j = i + t * 4;
                w[t] = (bytes[j] << 24) | (bytes[j + 1] << 16) | (bytes[j + 2] << 8) | bytes[j + 3];
            }
            for (let t = 16; t < 64; t++) {
                const s0 = rotr(7, w[t - 15]) ^ rotr(18, w[t - 15]) ^ (w[t - 15] >>> 3);
                const s1 = rotr(17, w[t - 2]) ^ rotr(19, w[t - 2]) ^ (w[t - 2] >>> 10);
                w[t] = (w[t - 16] + s0 + w[t - 7] + s1) | 0;
            }
            let [a, b, c, d, e, f, g, h] = H;
            for (let t = 0; t < 64; t++) {
                const S1 = rotr(6, e) ^ rotr(11, e) ^ rotr(25, e);
                const ch = (e & f) ^ (~e & g);
                const temp1 = (h + S1 + ch + K[t] + w[t]) | 0;
                const S0 = rotr(2, a) ^ rotr(13, a) ^ rotr(22, a);
                const maj = (a & b) ^ (a & c) ^ (b & c);
                const temp2 = (S0 + maj) | 0;
                h = g; g = f; f = e; e = (d + temp1) | 0;
                d = c; c = b; b = a; a = (temp1 + temp2) | 0;
            }
            H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
            H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
        }
        return H.map((v) => (v >>> 0).toString(16).padStart(8, '0')).join('');
    }

    async function sha256Hex(str) {
        try {
            if (global.crypto && global.crypto.subtle) {
                const buf = new TextEncoder().encode(str);
                const hashBuf = await global.crypto.subtle.digest('SHA-256', buf);
                return Array.from(new Uint8Array(hashBuf))
                    .map((b) => b.toString(16).padStart(2, '0'))
                    .join('');
            }
        } catch (e) {
            // Fallback for non-HTTPS contexts
        }
        return sha256FallbackHex(str);
    }

    function bytesToB64(bytes) {
        let bin = '';
        for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
        return btoa(bin);
    }

    function b64ToBytes(b64) {
        const bin = atob(b64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        return bytes;
    }

    function getSeedMaterial() {
        const cfg = global.PORTFOLIO_CONFIG || {};
        const origin = global.location && global.location.origin ? global.location.origin : 'local';
        const anchor = cfg.ADMIN_PORTAL_SHA256 || 'rifan-portfolio';
        const email = (cfg.ADMIN_EMAIL || '').trim().toLowerCase();
        return `${origin}|${anchor}|${email}|handoff-v1`;
    }

    async function deriveAesKey() {
        const materialHex = await sha256Hex(getSeedMaterial());
        const keyBytes = new Uint8Array(32);
        for (let i = 0; i < 32; i++) {
            keyBytes[i] = parseInt(materialHex.slice(i * 2, i * 2 + 2), 16);
        }
        return global.crypto.subtle.importKey(
            'raw',
            keyBytes,
            { name: 'AES-GCM' },
            false,
            ['encrypt', 'decrypt']
        );
    }

    function randomHex(byteCount = 16) {
        const arr = new Uint8Array(byteCount);
        if (global.crypto && global.crypto.getRandomValues) {
            global.crypto.getRandomValues(arr);
        } else {
            for (let i = 0; i < byteCount; i++) arr[i] = Math.floor(Math.random() * 256);
        }
        return Array.from(arr).map((b) => b.toString(16).padStart(2, '0')).join('');
    }

    async function createEncryptedHandoff(email) {
        const now = Date.now();
        const payload = {
            v: 1,
            nonce: randomHex(16),
            email: (email || '').trim().toLowerCase(),
            origin: global.location ? global.location.origin : '',
            issuedAt: now,
            expiresAt: now + HANDOFF_TTL_MS
        };
        const plainText = JSON.stringify(payload);

        try {
            if (global.crypto && global.crypto.subtle) {
                const key = await deriveAesKey();
                const iv = global.crypto.getRandomValues(new Uint8Array(12));
                const encoded = new TextEncoder().encode(plainText);
                const cipherBuf = await global.crypto.subtle.encrypt(
                    { name: 'AES-GCM', iv },
                    key,
                    encoded
                );
                const envelope = JSON.stringify({
                    alg: 'AES-256-GCM',
                    iv: bytesToB64(iv),
                    ct: bytesToB64(new Uint8Array(cipherBuf))
                });
                sessionStorage.setItem(AUTH_KEYS.HANDOFF, envelope);
                return true;
            }
        } catch (e) {
            // Fall through to HMAC-SHA256 fallback in non-secure contexts
        }

        const b64 = bytesToB64(new TextEncoder().encode(plainText));
        const sig = await sha256Hex(`${getSeedMaterial()}|${b64}`);
        sessionStorage.setItem(AUTH_KEYS.HANDOFF, JSON.stringify({ alg: 'SHA256-SIG', body: b64, sig }));
        return true;
    }

    async function consumeEncryptedHandoff(expectedEmail) {
        const raw = sessionStorage.getItem(AUTH_KEYS.HANDOFF);
        sessionStorage.removeItem(AUTH_KEYS.HANDOFF);
        if (!raw) return false;

        try {
            const parsed = JSON.parse(raw);
            let payloadText = '';

            if (parsed.alg === 'AES-256-GCM' && global.crypto && global.crypto.subtle) {
                const key = await deriveAesKey();
                const iv = b64ToBytes(parsed.iv);
                const ct = b64ToBytes(parsed.ct);
                const plainBuf = await global.crypto.subtle.decrypt(
                    { name: 'AES-GCM', iv },
                    key,
                    ct
                );
                payloadText = new TextDecoder().decode(plainBuf);
            } else if (parsed.alg === 'SHA256-SIG') {
                const expectedSig = await sha256Hex(`${getSeedMaterial()}|${parsed.body}`);
                if (expectedSig !== parsed.sig) return false;
                payloadText = new TextDecoder().decode(b64ToBytes(parsed.body));
            } else {
                return false;
            }

            const payload = JSON.parse(payloadText);
            const now = Date.now();
            if (!payload || typeof payload.expiresAt !== 'number' || now > payload.expiresAt) return false;
            if (payload.origin && global.location && payload.origin !== global.location.origin) return false;
            if (expectedEmail && payload.email !== expectedEmail.trim().toLowerCase()) return false;
            return true;
        } catch (e) {
            return false;
        }
    }

    function clearAdminAuthFlags() {
        sessionStorage.removeItem(AUTH_KEYS.HANDOFF);
        sessionStorage.removeItem(AUTH_KEYS.OAUTH_PENDING);
        sessionStorage.removeItem(AUTH_KEYS.ADMIN_ACTIVE);
        localStorage.removeItem(AUTH_KEYS.REMEMBER);
    }

    global.RifanCryptoAuth = {
        AUTH_KEYS,
        sha256Hex,
        createEncryptedHandoff,
        consumeEncryptedHandoff,
        clearAdminAuthFlags
    };
})(window);
