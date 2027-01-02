import { storageBucket } from './client.js';
import { DEFAULT_PORTFOLIO_DATA } from './portfolio.js';

// Require exactly one affected record before reporting success to the editor.
export async function saveRow(client, table, id, values) {
    const query = client.from(table);
    const operation = id ? query.update(values).eq('id', id) : query.insert(values);
    const { error } = await operation.select('id').single();
    if (error) throw error;
}

export function deleteRow(client, table, id) {
    return client.from(table).delete().eq('id', id).select('id').single();
}

export async function seedEmptyTables(client) {
    const rows = {
        experiences: DEFAULT_PORTFOLIO_DATA.experiences.map(({ category, year, title, subtitle }) =>
            ({ category, year, title, subtitle })),
        skills: DEFAULT_PORTFOLIO_DATA.skills.map(({ name, desc, icon }) =>
            ({ name, description: desc, icon })),
        projects: DEFAULT_PORTFOLIO_DATA.projects.map(({ category, title, role, tools, desc, img }) =>
            ({ category, title, role, tools, description: desc, img }))
    };
    const checks = await Promise.all(Object.keys(rows).map(async (table) => {
        const { error, count } = await client.from(table).select('id', { count: 'exact', head: true });
        if (error) throw error;
        return { table, count };
    }));
    const empty = checks.filter(({ count }) => count === 0);
    for (const { table } of empty) {
        const { error } = await client.from(table).insert(rows[table]);
        if (error) throw error;
    }
    return empty.length;
}

async function optimizeImageFileForUpload(file) {
    if (!file || !file.type.startsWith('image/') || file.type === 'image/svg+xml' || file.size <= 1024 * 1024) {
        return file;
    }
    const objUrl = URL.createObjectURL(file);
    try {
        const img = new Image();
        img.decoding = 'async';
        await new Promise((resolve, reject) => {
            img.onload = resolve;
            img.onerror = reject;
            img.src = objUrl;
        });
        const maxDim = 1600;
        const scale = Math.min(1, maxDim / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
        const targetW = Math.max(1, Math.round((img.naturalWidth || 1) * scale));
        const targetH = Math.max(1, Math.round((img.naturalHeight || 1) * scale));
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, targetW, targetH);
        const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/webp', 0.86));
        canvas.width = 0;
        canvas.height = 0;
        if (!blob || blob.size >= file.size) return file;
        const baseName = file.name.replace(/\.[^.]+$/, '');
        return new File([blob], `${baseName}.webp`, { type: 'image/webp' });
    } catch (e) {
        return file;
    } finally {
        URL.revokeObjectURL(objUrl);
    }
}

export async function uploadImageToSupabase(supabaseClient, file, folder) {
    if (!supabaseClient || !file) return null;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
        throw new Error('Gunakan gambar JPEG, PNG atau WebP.');
    }
    if (file.size > 10 * 1024 * 1024) {
        throw new Error('Ukuran file maksimal 10 MB.');
    }
    const { data: sessionData } = await supabaseClient.auth.getSession();
    if (!sessionData?.session) {
        throw new Error('Sesi login habis. Silakan Login ulang.');
    }

    const optimizedFile = await optimizeImageFileForUpload(file);
    const bucket = storageBucket;
    const extension = optimizedFile.type.split('/')[1];
    const safeName = crypto.randomUUID() + '.' + extension;
    const filePath = `${folder}/${Date.now()}-${safeName}`;

    const { error: uploadError } = await supabaseClient.storage
        .from(bucket)
        .upload(filePath, optimizedFile, {
            cacheControl: '3600',
            upsert: false,
            contentType: optimizedFile.type || undefined
        });

    if (uploadError) throw uploadError;
    const { data } = supabaseClient.storage.from(bucket).getPublicUrl(filePath);
    return data?.publicUrl || null;
}
