// ================= STANDALONE ENCRYPTED ADMIN DASHBOARD CONTROLLER =================
const Shared = window.RifanShared;
const supabaseClient = Shared.createSupabaseClientIfReady();
const isLiveSupabase = Boolean(supabaseClient);

let portfolioData = isLiveSupabase
    ? { experiences: [], skills: [], projects: [], achievements: [] }
    : Shared.loadLocalPortfolioData();
let currentUser = null;
let adminSearchQuery = '';
let activeAdminTab = 'overview';
let previewViewportMode = 'desktop';

const ADMIN_PAGE_SIZE = 12;
const visibleLimits = {
    experiences: ADMIN_PAGE_SIZE,
    skills: ADMIN_PAGE_SIZE,
    achievements: ADMIN_PAGE_SIZE,
    projects: ADMIN_PAGE_SIZE
};
const activePreviewUrls = new Map();

const loginPageUrl = new URL('../login/login-admin/', window.location.href).href;

const ICON_SVGS = {
    pen: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    trash: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
    star: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    award: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>'
};

function mapSupabaseUser(sbUser) {
    if (!sbUser) return null;
    const meta = sbUser.user_metadata || {};
    const email = sbUser.email || '';
    const admin = Shared.isEmailAdmin(email);
    return {
        id: sbUser.id,
        name: meta.full_name || meta.name || meta.username || (email ? email.split('@')[0] : 'Rifan'),
        email,
        role: admin ? 'Admin' : 'Visitor'
    };
}

function failClosedRedirect() {
    if (window.RifanCryptoAuth) {
        window.RifanCryptoAuth.clearAdminAuthFlags();
    }
    window.location.replace(loginPageUrl);
}

async function verifyAdminAccessAndInit() {
    if (!supabaseClient) {
        failClosedRedirect();
        return false;
    }

    const cryptoAuth = window.RifanCryptoAuth;
    const authKeys = cryptoAuth ? cryptoAuth.AUTH_KEYS : {
        ADMIN_ACTIVE: 'rifan_admin_session_active',
        REMEMBER: 'rifan_admin_remember'
    };

    try {
        const { data: userData, error } = await supabaseClient.auth.getUser();
        const sbUser = userData ? userData.user : null;

        if (error || !sbUser || !Shared.isEmailAdmin(sbUser.email)) {
            if (sbUser && !Shared.isEmailAdmin(sbUser.email)) {
                await supabaseClient.auth.signOut();
            }
            failClosedRedirect();
            return false;
        }

        const mapped = mapSupabaseUser(sbUser);
        const handoffValid = cryptoAuth ? await cryptoAuth.consumeEncryptedHandoff(mapped.email) : false;
        const activeTabSession = sessionStorage.getItem(authKeys.ADMIN_ACTIVE) === '1';
        const rememberFlag = localStorage.getItem(authKeys.REMEMBER) !== '0';

        if (!handoffValid && !activeTabSession && !rememberFlag) {
            await supabaseClient.auth.signOut();
            failClosedRedirect();
            return false;
        }

        sessionStorage.setItem(authKeys.ADMIN_ACTIVE, '1');
        currentUser = mapped;
        updateAdminIdentityUI();
        document.documentElement.classList.remove('auth-checking');

        supabaseClient.auth.onAuthStateChange((_event, session) => {
            const nextUser = mapSupabaseUser(session?.user || null);
            if (!nextUser || !Shared.isAdminUser(nextUser)) {
                failClosedRedirect();
            }
        });

        await refreshAdminData();
        return true;
    } catch (e) {
        failClosedRedirect();
        return false;
    }
}

document.addEventListener('DOMContentLoaded', async () => {
    setAdminCurrentDate();
    updateModeIndicators();
    await verifyAdminAccessAndInit();
});

function updateAdminIdentityUI() {
    const adminTopName = document.getElementById('adminTopName');
    const adminTopRole = document.getElementById('adminTopRole');
    const adminBannerName = document.getElementById('adminBannerName');
    const displayName = (currentUser && currentUser.name) || 'Rifan';

    if (adminTopName) adminTopName.textContent = displayName;
    if (adminTopRole) adminTopRole.textContent = 'Admin';
    if (adminBannerName) adminBannerName.textContent = displayName;
}

function updateModeIndicators() {
    const modeBadge = document.getElementById('adminModeBadge');
    const seedBtn = document.getElementById('btnSeedSupabase');
    if (isLiveSupabase) {
        if (modeBadge) {
            modeBadge.textContent = 'Live Supabase';
            modeBadge.classList.remove('local');
            modeBadge.classList.add('live');
        }
        if (seedBtn) seedBtn.classList.remove('hidden');
    } else if (modeBadge) {
        modeBadge.textContent = 'Offline';
        modeBadge.classList.remove('live');
        modeBadge.classList.add('local');
    }
}

async function refreshAdminData() {
    if (!supabaseClient) return;
    const res = await Shared.fetchPortfolioDataFromSupabase(supabaseClient);
    if (res.error) {
        showAdminError(res.error, 'Gagal mengambil data dari Supabase');
        return;
    }
    if (res.data) {
        portfolioData = {
            ...res.data,
            achievements: res.data.achievements || []
        };
    }
    renderActiveAdminTab();
}

async function handleLogout() {
    destroyPortfolioPreview();
    try {
        if (supabaseClient) {
            await supabaseClient.auth.signOut();
        }
    } finally {
        failClosedRedirect();
    }
}

// ================= TAB SWITCHING & MEMORY RECLAMATION =================
function unloadInactiveListDom(keepTab) {
    const listIds = {
        experiences: 'adminExpList',
        skills: 'adminSkillList',
        achievements: 'adminAchList',
        projects: 'adminProjectList'
    };
    Object.entries(listIds).forEach(([tabKey, elId]) => {
        if (tabKey !== keepTab) {
            const el = document.getElementById(elId);
            if (el && el.childElementCount > 0) {
                el.innerHTML = '';
            }
        }
    });
    if (keepTab !== 'portfolio') {
        destroyPortfolioPreview();
    }
}

function switchAdminTab(tabName) {
    activeAdminTab = tabName;
    document.querySelectorAll('.admin-nav-item[data-tab]').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    document.querySelectorAll('.admin-tab-panel').forEach((panel) => {
        panel.classList.toggle('active', panel.id === `tab-${tabName}`);
    });
    unloadInactiveListDom(tabName);
    renderActiveAdminTab();
    closeAdminSidebar();
}

function renderActiveAdminTab() {
    switch (activeAdminTab) {
        case 'overview':
            renderAdminOverview();
            break;
        case 'experiences':
            renderAdminExperiences();
            break;
        case 'skills':
            renderAdminSkills();
            break;
        case 'achievements':
            renderAdminAchievements();
            break;
        case 'projects':
            renderAdminProjects();
            break;
        case 'portfolio':
            mountPortfolioPreview();
            break;
    }
}

function renderAdminAll() {
    renderActiveAdminTab();
}

function loadMoreAdminItems(tabName) {
    visibleLimits[tabName] = (visibleLimits[tabName] || ADMIN_PAGE_SIZE) + ADMIN_PAGE_SIZE;
    renderActiveAdminTab();
}

function toggleAdminSidebar() {
    const sidebar = document.getElementById('adminSidebar');
    const backdrop = document.getElementById('adminSidebarBackdrop');
    if (!sidebar) return;
    const isOpen = sidebar.classList.toggle('open');
    if (backdrop) backdrop.classList.toggle('open', isOpen);
}

function closeAdminSidebar() {
    const sidebar = document.getElementById('adminSidebar');
    const backdrop = document.getElementById('adminSidebarBackdrop');
    if (sidebar) sidebar.classList.remove('open');
    if (backdrop) backdrop.classList.remove('open');
}

function setAdminCurrentDate() {
    const el = document.getElementById('adminCurrentDate');
    if (!el) return;
    el.textContent = new Date().toLocaleDateString('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
}

// ================= ON-DEMAND PORTFOLIO PREVIEW =================
function mountPortfolioPreview() {
    const stage = document.getElementById('portfolioPreviewStage');
    if (!stage) return;
    let iframe = stage.querySelector('iframe');
    if (!iframe) {
        iframe = document.createElement('iframe');
        iframe.className = previewViewportMode === 'mobile' ? 'preview-iframe mobile-mode' : 'preview-iframe';
        iframe.title = 'Preview Portofolio Rifan';
        iframe.src = '../index.html';
        stage.appendChild(iframe);
    }
}

function destroyPortfolioPreview() {
    const stage = document.getElementById('portfolioPreviewStage');
    if (!stage) return;
    const iframe = stage.querySelector('iframe');
    if (iframe) {
        iframe.src = 'about:blank';
        iframe.remove();
    }
}

function setPortfolioPreviewViewport(mode) {
    previewViewportMode = mode === 'mobile' ? 'mobile' : 'desktop';
    document.getElementById('previewDesktopBtn')?.classList.toggle('active', previewViewportMode === 'desktop');
    document.getElementById('previewMobileBtn')?.classList.toggle('active', previewViewportMode === 'mobile');
    const iframe = document.querySelector('#portfolioPreviewStage iframe');
    if (iframe) {
        iframe.classList.toggle('mobile-mode', previewViewportMode === 'mobile');
    }
}

function refreshPortfolioPreview() {
    const iframe = document.querySelector('#portfolioPreviewStage iframe');
    if (iframe) {
        iframe.src = `../index.html?preview=${Date.now()}`;
    } else {
        mountPortfolioPreview();
    }
}

// ================= ERROR & STORAGE HELPERS =================
function showAdminError(err, prefix = 'Gagal menyimpan') {
    const rawMsg = typeof err === 'string' ? err : (err?.message || 'Terjadi kesalahan.');
    let hint = '';
    if (/permission denied for table/i.test(rawMsg)) {
        hint = ' — Jalankan ulang supabase-setup.sql terbaru di SQL Editor Supabase.';
    } else if (/row-level security/i.test(rawMsg)) {
        hint = ' — Pastikan sudah login dengan email admin dan cek RLS Policy di Supabase.';
    } else if (/bucket/i.test(rawMsg)) {
        hint = ' — Bucket Storage "portfolio-images" belum ada. Jalankan supabase-setup.sql di Supabase.';
    } else if (/column .* does not exist|does not exist|schema cache/i.test(rawMsg)) {
        hint = ' — Struktur tabel Supabase belum update. Copy & Run ulang supabase-setup.sql.';
    } else if (/payload too large|maximum allowed size/i.test(rawMsg)) {
        hint = ' — Ukuran gambar terlalu besar. Kompres file terlebih dahulu.';
    }
    const fullText = `${prefix}: ${rawMsg}${hint}`;
    console.error('[Admin Error]', err);
    const box = document.getElementById('adminErrorAlert');
    const textEl = document.getElementById('adminErrorAlertText');
    if (box && textEl) {
        textEl.textContent = fullText;
        box.classList.remove('hidden');
        box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    showToast(fullText);
}

function clearAdminError() {
    const box = document.getElementById('adminErrorAlert');
    if (box) box.classList.add('hidden');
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

async function uploadImageToSupabase(file, folder) {
    if (!supabaseClient || !file) return null;
    if (file.size > 10 * 1024 * 1024) {
        throw new Error('Ukuran file maksimal 10 MB.');
    }
    const { data: sessionData } = await supabaseClient.auth.getSession();
    if (!sessionData?.session) {
        throw new Error('Sesi login habis. Silakan Login ulang.');
    }

    const optimizedFile = await optimizeImageFileForUpload(file);
    const bucket = Shared.getPortfolioConfig().STORAGE_BUCKET || 'portfolio-images';
    const safeName = optimizedFile.name.replace(/[^a-zA-Z0-9._-]/g, '_');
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

async function seedDefaultDataToSupabase() {
    if (!supabaseClient || !Shared.isAdminUser(currentUser)) {
        showToast('Hanya akun Admin yang dapat mengimport data ke Supabase.');
        return;
    }
    if (!confirm('Import data awal ke tabel Supabase yang masih kosong?')) return;

    try {
        showToast('Mengecek & mengimport data ke Supabase...');
        const [expCheck, skillCheck, projCheck, achCheck] = await Promise.all([
            supabaseClient.from('experiences').select('id', { count: 'exact', head: true }),
            supabaseClient.from('skills').select('id', { count: 'exact', head: true }),
            supabaseClient.from('projects').select('id', { count: 'exact', head: true }),
            supabaseClient.from('achievements').select('id', { count: 'exact', head: true })
        ]);

        const ops = [];
        if ((expCheck.count || 0) === 0) {
            ops.push(
                supabaseClient.from('experiences').insert(
                    Shared.DEFAULT_PORTFOLIO_DATA.experiences.map(({ category, year, title, subtitle }) => ({
                        category,
                        year,
                        title,
                        subtitle
                    }))
                )
            );
        }
        if ((skillCheck.count || 0) === 0) {
            ops.push(
                supabaseClient.from('skills').insert(
                    Shared.DEFAULT_PORTFOLIO_DATA.skills.map(({ name, desc, icon }) => ({
                        name,
                        description: desc,
                        icon
                    }))
                )
            );
        }
        if ((projCheck.count || 0) === 0) {
            ops.push(
                supabaseClient.from('projects').insert(
                    Shared.DEFAULT_PORTFOLIO_DATA.projects.map(({ category, title, role, tools, desc, img }) => ({
                        category,
                        title,
                        role,
                        tools: tools || '',
                        description: desc,
                        img
                    }))
                )
            );
        }
        if (!achCheck.error && (achCheck.count || 0) === 0) {
            ops.push(
                supabaseClient.from('achievements').insert(
                    Shared.DEFAULT_PORTFOLIO_DATA.achievements.map(({ category, title, desc, date, img }) => ({
                        category,
                        title,
                        description: desc,
                        date_obtained: date,
                        img
                    }))
                )
            );
        }

        if (ops.length === 0) {
            showToast('Semua tabel Supabase sudah berisi data.');
            return;
        }

        const results = await Promise.all(ops);
        const firstErr = results.find((r) => r.error)?.error;
        if (firstErr) throw firstErr;

        await refreshAdminData();
        clearAdminError();
        showToast('Data awal berhasil diimport ke Supabase!');
    } catch (err) {
        showAdminError(err, 'Gagal import ke Supabase');
    }
}

// ================= RENDER & SEARCH =================
function handleAdminSearch(query) {
    adminSearchQuery = query.trim().toLowerCase();
    renderActiveAdminTab();
}

function renderAdminOverview() {
    document.getElementById('statExpCount').textContent = portfolioData.experiences.length;
    document.getElementById('statSkillCount').textContent = portfolioData.skills.length;
    const statAch = document.getElementById('statAchCount');
    if (statAch) statAch.textContent = (portfolioData.achievements || []).length;
    document.getElementById('statProjectCount').textContent = portfolioData.projects.length;

    const feed = document.getElementById('adminRecentFeed');
    const recentItems = [
        ...(portfolioData.achievements || []).slice(-2).reverse().map((a) => ({
            title: a.title,
            meta: `Achievement • ${a.category} (${a.date})`
        })),
        ...portfolioData.projects.slice(-2).reverse().map((p) => ({
            title: p.title,
            meta: `Project • ${Shared.PROJECT_CATEGORY_META[p.category]?.label || p.category}`
        })),
        ...portfolioData.experiences.slice(-1).map((e) => ({
            title: e.title,
            meta: `Experience • ${e.category} (${e.year})`
        }))
    ];

    if (recentItems.length === 0) {
        feed.innerHTML = '<p style="font-size:0.85rem;color:#64748b;">Belum ada data. Tambahkan atau klik Import Data Awal ke Supabase.</p>';
        return;
    }

    feed.innerHTML = recentItems
        .map(
            (item) => `
            <div class="recent-feed-item">
                <strong>${Shared.escapeHtml(item.title)}</strong>
                <span>${Shared.escapeHtml(item.meta)}</span>
            </div>
        `
        )
        .join('');
}

function renderPaginatedRows(listEl, items, tabKey, rowRenderer) {
    const limit = adminSearchQuery ? items.length : (visibleLimits[tabKey] || ADMIN_PAGE_SIZE);
    const slice = items.slice(0, limit);
    let html = slice.map(rowRenderer).join('');
    if (items.length > limit) {
        const remaining = items.length - limit;
        html += `<button type="button" class="btn-load-more" onclick="loadMoreAdminItems('${tabKey}')">Muat lebih banyak (${remaining} lagi)</button>`;
    }
    listEl.innerHTML = html;
}

// --- Experiences CRUD ---
function renderAdminExperiences() {
    const list = document.getElementById('adminExpList');
    const badge = document.getElementById('expListBadge');
    const filtered = portfolioData.experiences.filter((item) => {
        if (!adminSearchQuery) return true;
        return `${item.category} ${item.year} ${item.title} ${item.subtitle}`
            .toLowerCase()
            .includes(adminSearchQuery);
    });

    badge.textContent = `${filtered.length} items`;
    if (filtered.length === 0) {
        list.innerHTML = '<p style="color:#64748b;font-size:0.9rem;">Tidak ada data experience.</p>';
        return;
    }

    renderPaginatedRows(list, filtered, 'experiences', (item) => `
        <div class="admin-item-row">
            <div class="admin-item-main">
                <div class="admin-item-text">
                    <span class="admin-item-badge">${Shared.escapeHtml(item.category)} • ${Shared.escapeHtml(item.year)}</span>
                    <h4>${Shared.escapeHtml(item.title)}</h4>
                    <p>${Shared.escapeHtml(item.subtitle)}</p>
                </div>
            </div>
            <div class="admin-item-actions">
                <button type="button" class="btn-icon-edit" onclick="editExperience('${Shared.escapeAttr(item.id)}')" title="Edit">${ICON_SVGS.pen}</button>
                <button type="button" class="btn-icon-delete" onclick="deleteExperience('${Shared.escapeAttr(item.id)}')" title="Hapus">${ICON_SVGS.trash}</button>
            </div>
        </div>
    `);
}

async function saveExperience(event) {
    event.preventDefault();
    const editId = document.getElementById('expEditId').value;
    const category = document.getElementById('expCategory').value;
    const year = document.getElementById('expYear').value.trim();
    const title = document.getElementById('expTitle').value.trim();
    const subtitle = document.getElementById('expSubtitle').value.trim();

    try {
        if (editId) {
            const { error } = await supabaseClient
                .from('experiences')
                .update({ category, year, title, subtitle })
                .eq('id', editId);
            if (error) throw error;
            showToast('Experience diperbarui di Supabase!');
        } else {
            const { error } = await supabaseClient
                .from('experiences')
                .insert([{ category, year, title, subtitle }]);
            if (error) throw error;
            showToast('Experience baru disimpan ke Supabase!');
        }
        cancelExpEdit();
        clearAdminError();
        await refreshAdminData();
    } catch (err) {
        showAdminError(err, 'Gagal menyimpan experience');
    }
}

function editExperience(id) {
    const item = portfolioData.experiences.find((e) => String(e.id) === String(id));
    if (!item) return;

    document.getElementById('expEditId').value = item.id;
    document.getElementById('expCategory').value = item.category;
    document.getElementById('expYear').value = item.year;
    document.getElementById('expTitle').value = item.title;
    document.getElementById('expSubtitle').value = item.subtitle;

    document.getElementById('expFormTitle').textContent = 'Edit Experience';
    document.getElementById('expSubmitBtn').textContent = 'Update Experience';
    document.getElementById('expCancelEditBtn').classList.remove('hidden');
}

function cancelExpEdit() {
    document.getElementById('expForm').reset();
    document.getElementById('expEditId').value = '';
    document.getElementById('expFormTitle').textContent = 'Tambah Experience';
    document.getElementById('expSubmitBtn').textContent = 'Simpan Experience';
    document.getElementById('expCancelEditBtn').classList.add('hidden');
}

async function deleteExperience(id) {
    const { error } = await supabaseClient.from('experiences').delete().eq('id', id);
    if (error) {
        showAdminError(error, 'Gagal menghapus experience');
        return;
    }
    await refreshAdminData();
    showToast('Experience dihapus dari Supabase.');
}

// --- Skills CRUD ---
function renderAdminSkills() {
    const list = document.getElementById('adminSkillList');
    const badge = document.getElementById('skillListBadge');
    const filtered = portfolioData.skills.filter((item) => {
        if (!adminSearchQuery) return true;
        return `${item.name} ${item.desc}`.toLowerCase().includes(adminSearchQuery);
    });

    badge.textContent = `${filtered.length} items`;
    if (filtered.length === 0) {
        list.innerHTML = '<p style="color:#64748b;font-size:0.9rem;">Tidak ada data skill.</p>';
        return;
    }

    renderPaginatedRows(list, filtered, 'skills', (item) => `
        <div class="admin-item-row">
            <div class="admin-item-main">
                ${
                    item.icon
                        ? `<img class="admin-item-thumb" width="48" height="48" src="${Shared.escapeAttr(Shared.resolveAssetUrl(item.icon, '../'))}" alt="${Shared.escapeAttr(item.name)}" loading="lazy" decoding="async">`
                        : `<div class="admin-item-thumb" style="display:flex;align-items:center;justify-content:center;color:#070342;">${ICON_SVGS.star}</div>`
                }
                <div class="admin-item-text">
                    <h4>${Shared.escapeHtml(item.name)}</h4>
                    <p>${Shared.escapeHtml(item.desc)}</p>
                </div>
            </div>
            <div class="admin-item-actions">
                <button type="button" class="btn-icon-edit" onclick="editSkill('${Shared.escapeAttr(item.id)}')" title="Edit">${ICON_SVGS.pen}</button>
                <button type="button" class="btn-icon-delete" onclick="deleteSkill('${Shared.escapeAttr(item.id)}')" title="Hapus">${ICON_SVGS.trash}</button>
            </div>
        </div>
    `);
}

async function saveSkill(event) {
    event.preventDefault();
    const editId = document.getElementById('skillEditId').value;
    const name = document.getElementById('skillName').value.trim();
    const desc = document.getElementById('skillDesc').value.trim();
    const iconUrl = document.getElementById('skillIconUrl').value.trim();
    const iconData = document.getElementById('skillIconData').value;
    const fileInput = document.getElementById('skillIconFile');
    const selectedFile = fileInput.files && fileInput.files[0];

    try {
        let finalIcon = iconUrl || (iconData && !iconData.startsWith('data:') ? iconData : '');
        if (selectedFile) {
            showToast('Mengupload ikon ke Supabase Storage...');
            finalIcon = await uploadImageToSupabase(selectedFile, 'skills');
        }

        if (editId) {
            const payload = { name, description: desc };
            if (finalIcon || iconUrl === '') payload.icon = finalIcon;
            const { error } = await supabaseClient.from('skills').update(payload).eq('id', editId);
            if (error) throw error;
            showToast('Skill diperbarui di Supabase!');
        } else {
            const { error } = await supabaseClient
                .from('skills')
                .insert([{ name, description: desc, icon: finalIcon }]);
            if (error) throw error;
            showToast('Skill baru disimpan ke Supabase!');
        }
        cancelSkillEdit();
        clearAdminError();
        await refreshAdminData();
    } catch (err) {
        showAdminError(err, 'Gagal menyimpan skill');
    }
}

function editSkill(id) {
    const item = portfolioData.skills.find((s) => String(s.id) === String(id));
    if (!item) return;

    document.getElementById('skillEditId').value = item.id;
    document.getElementById('skillName').value = item.name;
    document.getElementById('skillDesc').value = item.desc;
    document.getElementById('skillIconUrl').value = item.icon && !item.icon.startsWith('data:') ? item.icon : '';
    document.getElementById('skillIconData').value = item.icon && item.icon.startsWith('data:') ? item.icon : '';

    const previewBox = document.getElementById('skillIconPreviewBox');
    const previewImg = document.getElementById('skillIconPreview');
    if (item.icon) {
        previewImg.src = Shared.resolveAssetUrl(item.icon, '../');
        previewBox.classList.remove('hidden');
    } else {
        previewBox.classList.add('hidden');
    }

    document.getElementById('skillFormTitle').textContent = 'Edit Skill';
    document.getElementById('skillSubmitBtn').textContent = 'Update Skill';
    document.getElementById('skillCancelEditBtn').classList.remove('hidden');
}

function cancelSkillEdit() {
    document.getElementById('skillForm').reset();
    revokePreviewUrl('skillIconPreview');
    document.getElementById('skillEditId').value = '';
    document.getElementById('skillIconData').value = '';
    document.getElementById('skillIconPreviewBox').classList.add('hidden');
    document.getElementById('skillFormTitle').textContent = 'Tambah Skill';
    document.getElementById('skillSubmitBtn').textContent = 'Simpan Skill';
    document.getElementById('skillCancelEditBtn').classList.add('hidden');
}

async function deleteSkill(id) {
    const { error } = await supabaseClient.from('skills').delete().eq('id', id);
    if (error) {
        showAdminError(error, 'Gagal menghapus skill');
        return;
    }
    await refreshAdminData();
    showToast('Skill dihapus dari Supabase.');
}

// --- Achievements CRUD ---
function renderAdminAchievements() {
    const list = document.getElementById('adminAchList');
    const badge = document.getElementById('achListBadge');
    if (!list || !badge) return;

    const items = portfolioData.achievements || [];
    const filtered = items.filter((item) => {
        if (!adminSearchQuery) return true;
        return `${item.category} ${item.title} ${item.desc} ${item.date}`
            .toLowerCase()
            .includes(adminSearchQuery);
    });

    badge.textContent = `${filtered.length} items`;
    if (filtered.length === 0) {
        list.innerHTML = '<p style="color:#64748b;font-size:0.9rem;">Tidak ada data achievement.</p>';
        return;
    }

    renderPaginatedRows(list, filtered, 'achievements', (item) => `
        <div class="admin-item-row">
            <div class="admin-item-main">
                ${
                    item.img
                        ? `<img class="admin-item-thumb" width="48" height="48" src="${Shared.escapeAttr(Shared.resolveAssetUrl(item.img, '../'))}" alt="${Shared.escapeAttr(item.title)}" loading="lazy" decoding="async">`
                        : `<div class="admin-item-thumb" style="display:flex;align-items:center;justify-content:center;color:#070342;">${ICON_SVGS.award}</div>`
                }
                <div class="admin-item-text">
                    <span class="admin-item-badge">${Shared.escapeHtml(item.category)} • ${Shared.escapeHtml(item.date)}</span>
                    <h4>${Shared.escapeHtml(item.title)}</h4>
                    <p>${Shared.escapeHtml(item.desc)}</p>
                </div>
            </div>
            <div class="admin-item-actions">
                <button type="button" class="btn-icon-edit" onclick="editAchievement('${Shared.escapeAttr(item.id)}')" title="Edit">${ICON_SVGS.pen}</button>
                <button type="button" class="btn-icon-delete" onclick="deleteAchievement('${Shared.escapeAttr(item.id)}')" title="Hapus">${ICON_SVGS.trash}</button>
            </div>
        </div>
    `);
}

async function saveAchievement(event) {
    event.preventDefault();
    const editId = document.getElementById('achEditId').value;
    const category = document.getElementById('achCategory').value;
    const title = document.getElementById('achTitle').value.trim();
    const desc = document.getElementById('achDesc').value.trim();
    const date = document.getElementById('achDate').value.trim();
    const imgUrl = document.getElementById('achImgUrl').value.trim();
    const imgData = document.getElementById('achImgData').value;
    const fileInput = document.getElementById('achImgFile');
    const selectedFile = fileInput.files && fileInput.files[0];

    try {
        let finalImg = imgUrl || (imgData && !imgData.startsWith('data:') ? imgData : '');
        if (selectedFile) {
            showToast('Mengupload gambar sertifikat ke Supabase Storage...');
            finalImg = await uploadImageToSupabase(selectedFile, 'achievements');
        }

        if (editId) {
            const payload = { category, title, description: desc, date_obtained: date };
            if (finalImg || imgUrl === '') payload.img = finalImg;
            const { error } = await supabaseClient.from('achievements').update(payload).eq('id', editId);
            if (error) throw error;
            showToast('Achievement diperbarui di Supabase!');
        } else {
            const { error } = await supabaseClient
                .from('achievements')
                .insert([{ category, title, description: desc, date_obtained: date, img: finalImg }]);
            if (error) throw error;
            showToast('Achievement baru disimpan ke Supabase!');
        }
        cancelAchEdit();
        clearAdminError();
        await refreshAdminData();
    } catch (err) {
        showAdminError(err, 'Gagal menyimpan achievement');
    }
}

function editAchievement(id) {
    const item = (portfolioData.achievements || []).find((a) => String(a.id) === String(id));
    if (!item) return;

    document.getElementById('achEditId').value = item.id;
    document.getElementById('achCategory').value = item.category;
    document.getElementById('achTitle').value = item.title;
    document.getElementById('achDesc').value = item.desc;
    document.getElementById('achDate').value = item.date;
    document.getElementById('achImgUrl').value = item.img && !item.img.startsWith('data:') ? item.img : '';
    document.getElementById('achImgData').value = item.img && item.img.startsWith('data:') ? item.img : '';

    const previewBox = document.getElementById('achImgPreviewBox');
    const previewImg = document.getElementById('achImgPreview');
    if (item.img) {
        previewImg.src = Shared.resolveAssetUrl(item.img, '../');
        previewBox.classList.remove('hidden');
    } else {
        previewBox.classList.add('hidden');
    }

    document.getElementById('achFormTitle').textContent = 'Edit Achievement';
    document.getElementById('achSubmitBtn').textContent = 'Update Achievement';
    document.getElementById('achCancelEditBtn').classList.remove('hidden');
}

function cancelAchEdit() {
    document.getElementById('achForm').reset();
    revokePreviewUrl('achImgPreview');
    document.getElementById('achEditId').value = '';
    document.getElementById('achImgData').value = '';
    document.getElementById('achImgPreviewBox').classList.add('hidden');
    document.getElementById('achFormTitle').textContent = 'Tambah Achievement';
    document.getElementById('achSubmitBtn').textContent = 'Simpan Achievement';
    document.getElementById('achCancelEditBtn').classList.add('hidden');
}

async function deleteAchievement(id) {
    const { error } = await supabaseClient.from('achievements').delete().eq('id', id);
    if (error) {
        showAdminError(error, 'Gagal menghapus achievement');
        return;
    }
    await refreshAdminData();
    showToast('Achievement dihapus dari Supabase.');
}

// --- Projects CRUD ---
function renderAdminProjects() {
    const list = document.getElementById('adminProjectList');
    const badge = document.getElementById('projectListBadge');
    const filtered = portfolioData.projects.filter((item) => {
        if (!adminSearchQuery) return true;
        const catLabel = Shared.PROJECT_CATEGORY_META[item.category]?.label || item.category;
        return `${catLabel} ${item.title} ${item.role} ${item.desc}`
            .toLowerCase()
            .includes(adminSearchQuery);
    });

    badge.textContent = `${filtered.length} items`;
    if (filtered.length === 0) {
        list.innerHTML = '<p style="color:#64748b;font-size:0.9rem;">Tidak ada data project.</p>';
        return;
    }

    renderPaginatedRows(list, filtered, 'projects', (item) => `
        <div class="admin-item-row">
            <div class="admin-item-main">
                <img class="admin-item-thumb" width="48" height="48" src="${Shared.escapeAttr(Shared.resolveAssetUrl(item.img || Shared.DEFAULT_AVATAR_URL, '../'))}" alt="${Shared.escapeAttr(item.title)}" loading="lazy" decoding="async">
                <div class="admin-item-text">
                    <span class="admin-item-badge">${Shared.escapeHtml(Shared.PROJECT_CATEGORY_META[item.category]?.label || item.category)} • ${Shared.escapeHtml(item.role)}</span>
                    <h4>${Shared.escapeHtml(item.title)}</h4>
                    <p>${Shared.escapeHtml(item.desc)}</p>
                </div>
            </div>
            <div class="admin-item-actions">
                <button type="button" class="btn-icon-edit" onclick="editProject('${Shared.escapeAttr(item.id)}')" title="Edit">${ICON_SVGS.pen}</button>
                <button type="button" class="btn-icon-delete" onclick="deleteProject('${Shared.escapeAttr(item.id)}')" title="Hapus">${ICON_SVGS.trash}</button>
            </div>
        </div>
    `);
}

async function saveProject(event) {
    event.preventDefault();
    const editId = document.getElementById('projectEditId').value;
    const category = document.getElementById('projectCategory').value;
    const title = document.getElementById('projectTitle').value.trim();
    const role = document.getElementById('projectRole').value.trim();
    const tools = document.getElementById('projectTools').value.trim();
    const desc = document.getElementById('projectDesc').value.trim();
    const imgUrl = document.getElementById('projectImgUrl').value.trim();
    const imgData = document.getElementById('projectImgData').value;
    const fileInput = document.getElementById('projectImgFile');
    const selectedFile = fileInput.files && fileInput.files[0];

    try {
        let finalImg = imgUrl || (imgData && !imgData.startsWith('data:') ? imgData : 'Source/poto/homepage fix (2).webp');
        if (selectedFile) {
            showToast('Mengupload gambar project ke Supabase Storage...');
            finalImg = await uploadImageToSupabase(selectedFile, 'projects');
        }

        if (editId) {
            const { error } = await supabaseClient
                .from('projects')
                .update({ category, title, role, tools, description: desc, img: finalImg })
                .eq('id', editId);
            if (error) throw error;
            showToast('Project diperbarui di Supabase!');
        } else {
            const { error } = await supabaseClient
                .from('projects')
                .insert([{ category, title, role, tools, description: desc, img: finalImg }]);
            if (error) throw error;
            showToast('Project baru disimpan ke Supabase!');
        }
        cancelProjectEdit();
        clearAdminError();
        await refreshAdminData();
    } catch (err) {
        showAdminError(err, 'Gagal menyimpan project');
    }
}

function editProject(id) {
    const item = portfolioData.projects.find((p) => String(p.id) === String(id));
    if (!item) return;

    document.getElementById('projectEditId').value = item.id;
    document.getElementById('projectCategory').value = item.category;
    document.getElementById('projectTitle').value = item.title;
    document.getElementById('projectRole').value = item.role;
    document.getElementById('projectTools').value = item.tools || '';
    document.getElementById('projectDesc').value = item.desc;
    document.getElementById('projectImgUrl').value = item.img && !item.img.startsWith('data:') ? item.img : '';
    document.getElementById('projectImgData').value = item.img && item.img.startsWith('data:') ? item.img : '';

    const previewBox = document.getElementById('projectImgPreviewBox');
    const previewImg = document.getElementById('projectImgPreview');
    if (item.img) {
        previewImg.src = Shared.resolveAssetUrl(item.img, '../');
        previewBox.classList.remove('hidden');
    } else {
        previewBox.classList.add('hidden');
    }

    document.getElementById('projectFormTitle').textContent = 'Edit Project';
    document.getElementById('projectSubmitBtn').textContent = 'Update Project';
    document.getElementById('projectCancelEditBtn').classList.remove('hidden');
}

function cancelProjectEdit() {
    document.getElementById('projectForm').reset();
    revokePreviewUrl('projectImgPreview');
    document.getElementById('projectEditId').value = '';
    document.getElementById('projectImgData').value = '';
    document.getElementById('projectImgPreviewBox').classList.add('hidden');
    document.getElementById('projectFormTitle').textContent = 'Tambah Project';
    document.getElementById('projectSubmitBtn').textContent = 'Simpan Project';
    document.getElementById('projectCancelEditBtn').classList.add('hidden');
}

async function deleteProject(id) {
    const { error } = await supabaseClient.from('projects').delete().eq('id', id);
    if (error) {
        showAdminError(error, 'Gagal menghapus project');
        return;
    }
    await refreshAdminData();
    showToast('Project dihapus dari Supabase.');
}

// ================= LIGHTWEIGHT FILE PREVIEW (NO BASE64 BLOAT) =================
function revokePreviewUrl(previewImgId) {
    const prev = activePreviewUrls.get(previewImgId);
    if (prev) {
        URL.revokeObjectURL(prev);
        activePreviewUrls.delete(previewImgId);
    }
}

function handleFileUploadPreview(input, previewImgId, hiddenInputId) {
    const file = input.files && input.files[0];
    if (!file) return;
    revokePreviewUrl(previewImgId);
    const objUrl = URL.createObjectURL(file);
    activePreviewUrls.set(previewImgId, objUrl);
    document.getElementById(hiddenInputId).value = '';
    const imgEl = document.getElementById(previewImgId);
    imgEl.src = objUrl;
    imgEl.parentElement.classList.remove('hidden');
}

let toastTimer = null;
function showToast(message) {
    const toast = document.getElementById('toastNotification');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.add('hidden');
    }, 3600);
}
