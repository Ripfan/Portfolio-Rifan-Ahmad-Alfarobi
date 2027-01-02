import { ICON_SVGS, renderAdminOverview } from '../views/admin.js';
import { createClient, getAdmin, endSession } from '../models/client.js';
import { saveRow, deleteRow, seedEmptyTables, uploadImageToSupabase } from '../models/admin.js';
import { savePassword } from '../models/password.js';
import * as Model from '../models/portfolio.js';
import { bindActions, escapeHtml } from '../views/html.js';

const supabaseClient = createClient();
const isLiveSupabase = Boolean(supabaseClient);

let portfolioData = { experiences: [], skills: [], projects: [], achievements: [] };
let currentUser = null;
let adminSearchQuery = '';
let activeAdminTab = 'overview';

const ADMIN_PAGE_SIZE = 12;
const visibleLimits = {
    experiences: ADMIN_PAGE_SIZE,
    skills: ADMIN_PAGE_SIZE,
    achievements: ADMIN_PAGE_SIZE,
    projects: ADMIN_PAGE_SIZE
};
const activePreviewUrls = new Map();

const publicPortfolioUrl = new URL('../', window.location.href).href;
const adminView = document.getElementById('adminView');

function failClosedRedirect() {
    adminView.hidden = true;
    window.location.replace(publicPortfolioUrl);
}

async function verifyAdminAccessAndInit() {
    try {
        const user = await getAdmin(supabaseClient);
        if (!user) return failClosedRedirect();
        currentUser = {
            id: user.id,
            name: user.user_metadata?.full_name || user.user_metadata?.name || 'Rifan',
            role: 'Admin'
        };
        updateAdminIdentityUI();
        supabaseClient.auth.onAuthStateChange((event, session) => {
            if (!session || session.user.id !== currentUser.id) return failClosedRedirect();
            if (event === 'TOKEN_REFRESHED' || event === 'USER_UPDATED') {
                setTimeout(() => getAdmin(supabaseClient).then((admin) => {
                    if (!admin) failClosedRedirect();
                }).catch(failClosedRedirect), 0);
            }
        });
        bindAdminControls();
        adminView.hidden = false;
        await refreshAdminData();
    } catch {
        failClosedRedirect();
    }
}

// A browser history restore must not redisplay a signed-out dashboard.
window.addEventListener('pagehide', () => { adminView.hidden = true; });
window.addEventListener('pageshow', (event) => {
    if (event.persisted) location.reload();
});

function bindAdminControls() {
    bindActions(adminView, {
        tab: switchAdminTab, closeAdminSidebar, toggleAdminSidebar, handleLogout,
        openPublicPortfolio, openPasswordDialog, clearAdminError, seedDefaultDataToSupabase, loadMoreAdminItems,
        editExperience, editSkill, editAchievement, editProject,
        cancelExpEdit, cancelSkillEdit, cancelAchEdit, cancelProjectEdit,
        deleteExperience, deleteSkill, deleteAchievement, deleteProject
    });
    bindPasswordDialog();
    const forms = { expForm: saveExperience, skillForm: saveSkill, achForm: saveAchievement, projectForm: saveProject };
    for (const [id, submit] of Object.entries(forms)) document.getElementById(id).addEventListener('submit', submit);
    document.getElementById('adminSearchInput').addEventListener('input', (event) => handleAdminSearch(event.target.value));
    for (const input of document.querySelectorAll('[data-preview]')) {
        input.addEventListener('change', () => handleFileUploadPreview(input, input.dataset.preview, input.dataset.field));
    }
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') closeAdminSidebar();
    });
    matchMedia('(max-width: 960px)').addEventListener('change', closeAdminSidebar);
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
    const res = await Model.fetchPortfolioDataFromSupabase(supabaseClient);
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

const passwordDialog = document.getElementById('passwordDialog');

function openPasswordDialog() {
    closeAdminSidebar();
    passwordDialog.showModal();
}

function bindPasswordDialog() {
    const form = document.getElementById('changePasswordForm');
    const fields = ['currentPassword', 'newPassword', 'confirmPassword'].map(id => document.getElementById(id));
    const toggle = document.getElementById('showPasswords');
    const cancel = document.getElementById('cancelPassword');
    const submit = form.querySelector('[type=submit]');
    const feedback = document.getElementById('passwordError');

    function setVisibility() {
        for (const field of fields) field.type = toggle.checked ? 'text' : 'password';
    }

    toggle.addEventListener('change', setVisibility);
    cancel.addEventListener('click', () => passwordDialog.close());
    passwordDialog.addEventListener('cancel', event => {
        if (submit.disabled) event.preventDefault();
    });
    passwordDialog.addEventListener('close', () => {
        form.reset();
        setVisibility();
        feedback.hidden = true;
    });
    form.addEventListener('submit', async event => {
        event.preventDefault();
        if (submit.disabled) return;
        submit.disabled = cancel.disabled = true;
        feedback.hidden = true;
        try {
            const issue = await savePassword(supabaseClient, fields[1].value, fields[2].value, {
                id: currentUser.id, current: fields[0].value
            });
            if (issue) {
                feedback.textContent = issue;
                feedback.hidden = false;
                return;
            }
            passwordDialog.close();
            showToast('Kata sandi berhasil diperbarui.');
        } catch {
            feedback.textContent = 'Periksa koneksi lalu coba lagi.';
            feedback.hidden = false;
        } finally {
            submit.disabled = cancel.disabled = false;
        }
    });
}

async function handleLogout() {
    try {
        await endSession(supabaseClient);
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
}

function switchAdminTab(tabName) {
    activeAdminTab = tabName;
    window.scrollTo(0, 0);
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
            renderAdminOverview(portfolioData, adminSearchQuery);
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
    document.querySelector('.admin-mobile-menu-btn').setAttribute('aria-expanded', String(isOpen));
    if (isOpen) sidebar.querySelector('.admin-sidebar-close').focus();
    if (backdrop) backdrop.classList.toggle('open', isOpen);
}

function closeAdminSidebar() {
    const sidebar = document.getElementById('adminSidebar');
    const backdrop = document.getElementById('adminSidebarBackdrop');
    const trigger = document.querySelector('.admin-mobile-menu-btn');
    if (sidebar?.classList.contains('open')) trigger.focus();
    trigger.setAttribute('aria-expanded', 'false');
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

// ================= NAVIGATE TO PUBLIC PORTFOLIO PREVIEW =================
function openPublicPortfolio() {
    window.location.href = publicPortfolioUrl;
}

// ================= ERROR & STORAGE HELPERS =================
function showAdminError(err, prefix = 'Gagal menyimpan') {
    const rawMsg = typeof err === 'string' ? err : (err?.message || 'Terjadi kesalahan.');
    let hint = '';
    if (/permission denied for table/i.test(rawMsg)) {
        hint = ' — Jalankan ulang database/setup.sql terbaru di SQL Editor Supabase.';
    } else if (/row-level security/i.test(rawMsg)) {
        hint = ' — Pastikan sudah login dengan email admin dan cek RLS Policy di Supabase.';
    } else if (/bucket/i.test(rawMsg)) {
        hint = ' — Bucket Storage "portfolio-images" belum ada. Jalankan database/setup.sql di Supabase.';
    } else if (/column .* does not exist|does not exist|schema cache/i.test(rawMsg)) {
        hint = ' — Struktur tabel Supabase belum update. Copy & Run ulang database/setup.sql.';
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

async function seedDefaultDataToSupabase() {
    if (!supabaseClient || !currentUser) {
        showToast('Hanya akun Admin yang dapat mengimport data ke Supabase.');
        return;
    }
    if (!confirm('Import data awal ke tabel Supabase yang masih kosong?')) return;

    try {
        showToast('Mengecek & mengimport data ke Supabase...');
        if (!await seedEmptyTables(supabaseClient)) {
            showToast('Tidak ada data awal yang perlu diimpor.');
            return;
        }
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

function renderPaginatedRows(listEl, items, tabKey, rowRenderer) {
    const limit = adminSearchQuery ? items.length : (visibleLimits[tabKey] || ADMIN_PAGE_SIZE);
    const slice = items.slice(0, limit);
    let html = slice.map(rowRenderer).join('');
    if (items.length > limit) {
        const remaining = items.length - limit;
        html += `<button type="button" class="btn-load-more" data-action="loadMoreAdminItems" data-value="${tabKey}">Muat lebih banyak (${remaining} lagi)</button>`;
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
        list.innerHTML = '<p class="empty-state">Tidak ada data experience.</p>';
        return;
    }

    renderPaginatedRows(list, filtered, 'experiences', (item) => `
        <div class="admin-item-row">
            <div class="admin-item-main">
                <div class="admin-item-text">
                    <span class="admin-item-badge">${escapeHtml(item.category)} • ${escapeHtml(item.year)}</span>
                    <h4>${escapeHtml(item.title)}</h4>
                    <p>${escapeHtml(item.subtitle)}</p>
                </div>
            </div>
            <div class="admin-item-actions">
                <button type="button" class="btn-icon-edit" data-action="editExperience" data-value="${escapeHtml(item.id)}" title="Edit">${ICON_SVGS.pen}</button>
                <button type="button" class="btn-icon-delete" data-action="deleteExperience" data-value="${escapeHtml(item.id)}" title="Hapus">${ICON_SVGS.trash}</button>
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
        await saveRow(supabaseClient, 'experiences', editId, { category, year, title, subtitle });
        showToast(editId ? 'Experience diperbarui.' : 'Experience disimpan.');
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
    document.getElementById('expForm').scrollIntoView({ block: 'nearest' });
}

function cancelExpEdit() {
    document.getElementById('expForm').reset();
    document.getElementById('expEditId').value = '';
    document.getElementById('expFormTitle').textContent = 'Tambah Experience';
    document.getElementById('expSubmitBtn').textContent = 'Simpan Experience';
    document.getElementById('expCancelEditBtn').classList.add('hidden');
}

async function deleteExperience(id) {
    if (!confirm('Hapus data ini dari portofolio?')) return;
    const { error } = await deleteRow(supabaseClient, 'experiences', id);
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
        list.innerHTML = '<p class="empty-state">Tidak ada data skill.</p>';
        return;
    }

    renderPaginatedRows(list, filtered, 'skills', (item) => `
        <div class="admin-item-row">
            <div class="admin-item-main">
                ${
                    item.icon
                        ? `<img class="admin-item-thumb" width="48" height="48" src="${escapeHtml(Model.imageUrl(item.icon))}" alt="${escapeHtml(item.name)}" loading="lazy" decoding="async">`
                        : `<div class="admin-item-thumb">${ICON_SVGS.star}</div>`
                }
                <div class="admin-item-text">
                    <h4>${escapeHtml(item.name)}</h4>
                    <p>${escapeHtml(item.desc)}</p>
                </div>
            </div>
            <div class="admin-item-actions">
                <button type="button" class="btn-icon-edit" data-action="editSkill" data-value="${escapeHtml(item.id)}" title="Edit">${ICON_SVGS.pen}</button>
                <button type="button" class="btn-icon-delete" data-action="deleteSkill" data-value="${escapeHtml(item.id)}" title="Hapus">${ICON_SVGS.trash}</button>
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
        if (!selectedFile && finalIcon && !Model.resolveAssetUrl(finalIcon)) {
            throw new Error('Masukkan URL HTTPS atau jalur gambar di assets/images/.');
        }
        if (selectedFile) {
            showToast('Mengupload ikon ke Supabase Storage...');
            finalIcon = await uploadImageToSupabase(supabaseClient, selectedFile, 'skills');
        }

        await saveRow(supabaseClient, 'skills', editId, { name, description: desc, icon: finalIcon });
        showToast(editId ? 'Skill diperbarui.' : 'Skill disimpan.');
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
        previewImg.src = Model.imageUrl(item.icon);
        previewBox.classList.remove('hidden');
    } else {
        previewBox.classList.add('hidden');
    }

    document.getElementById('skillFormTitle').textContent = 'Edit Skill';
    document.getElementById('skillSubmitBtn').textContent = 'Update Skill';
    document.getElementById('skillCancelEditBtn').classList.remove('hidden');
    document.getElementById('skillForm').scrollIntoView({ block: 'nearest' });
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
    if (!confirm('Hapus data ini dari portofolio?')) return;
    const { error } = await deleteRow(supabaseClient, 'skills', id);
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
        list.innerHTML = '<p class="empty-state">Tidak ada data achievement.</p>';
        return;
    }

    renderPaginatedRows(list, filtered, 'achievements', (item) => `
        <div class="admin-item-row">
            <div class="admin-item-main">
                ${
                    item.img
                        ? `<img class="admin-item-thumb" width="48" height="48" src="${escapeHtml(Model.imageUrl(item.img))}" alt="${escapeHtml(item.title)}" loading="lazy" decoding="async">`
                        : `<div class="admin-item-thumb">${ICON_SVGS.award}</div>`
                }
                <div class="admin-item-text">
                    <span class="admin-item-badge">${escapeHtml(item.category)} • ${escapeHtml(item.date)}</span>
                    <h4>${escapeHtml(item.title)}</h4>
                    <p>${escapeHtml(item.desc)}</p>
                </div>
            </div>
            <div class="admin-item-actions">
                <button type="button" class="btn-icon-edit" data-action="editAchievement" data-value="${escapeHtml(item.id)}" title="Edit">${ICON_SVGS.pen}</button>
                <button type="button" class="btn-icon-delete" data-action="deleteAchievement" data-value="${escapeHtml(item.id)}" title="Hapus">${ICON_SVGS.trash}</button>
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
        if (!selectedFile && finalImg && !Model.resolveAssetUrl(finalImg)) {
            throw new Error('Masukkan URL HTTPS atau jalur gambar di assets/images/.');
        }
        if (selectedFile) {
            showToast('Mengupload gambar sertifikat ke Supabase Storage...');
            finalImg = await uploadImageToSupabase(supabaseClient, selectedFile, 'achievements');
        }

        await saveRow(supabaseClient, 'achievements', editId, { category, title, description: desc, date_obtained: date, img: finalImg });
        showToast(editId ? 'Achievement diperbarui.' : 'Achievement disimpan.');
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
        previewImg.src = Model.imageUrl(item.img);
        previewBox.classList.remove('hidden');
    } else {
        previewBox.classList.add('hidden');
    }

    document.getElementById('achFormTitle').textContent = 'Edit Achievement';
    document.getElementById('achSubmitBtn').textContent = 'Update Achievement';
    document.getElementById('achCancelEditBtn').classList.remove('hidden');
    document.getElementById('achForm').scrollIntoView({ block: 'nearest' });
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
    if (!confirm('Hapus data ini dari portofolio?')) return;
    const { error } = await deleteRow(supabaseClient, 'achievements', id);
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
        const catLabel = Model.PROJECT_CATEGORY_META[item.category]?.label || item.category;
        return `${catLabel} ${item.title} ${item.role} ${item.desc}`
            .toLowerCase()
            .includes(adminSearchQuery);
    });

    badge.textContent = `${filtered.length} items`;
    if (filtered.length === 0) {
        list.innerHTML = '<p class="empty-state">Tidak ada data project.</p>';
        return;
    }

    renderPaginatedRows(list, filtered, 'projects', (item) => `
        <div class="admin-item-row">
            <div class="admin-item-main">
                <img class="admin-item-thumb" width="48" height="48" src="${escapeHtml(Model.imageUrl(item.img || Model.DEFAULT_AVATAR_URL))}" alt="${escapeHtml(item.title)}" loading="lazy" decoding="async">
                <div class="admin-item-text">
                    <span class="admin-item-badge">${escapeHtml(Model.PROJECT_CATEGORY_META[item.category]?.label || item.category)} • ${escapeHtml(item.role)}</span>
                    <h4>${escapeHtml(item.title)}</h4>
                    <p>${escapeHtml(item.desc)}</p>
                </div>
            </div>
            <div class="admin-item-actions">
                <button type="button" class="btn-icon-edit" data-action="editProject" data-value="${escapeHtml(item.id)}" title="Edit">${ICON_SVGS.pen}</button>
                <button type="button" class="btn-icon-delete" data-action="deleteProject" data-value="${escapeHtml(item.id)}" title="Hapus">${ICON_SVGS.trash}</button>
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
        let finalImg = imgUrl || (imgData && !imgData.startsWith('data:') ? imgData : 'assets/images/homepage fix (2).webp');
        if (!selectedFile && finalImg && !Model.resolveAssetUrl(finalImg)) {
            throw new Error('Masukkan URL HTTPS atau jalur gambar di assets/images/.');
        }
        if (selectedFile) {
            showToast('Mengupload gambar project ke Supabase Storage...');
            finalImg = await uploadImageToSupabase(supabaseClient, selectedFile, 'projects');
        }

        await saveRow(supabaseClient, 'projects', editId, { category, title, role, tools, description: desc, img: finalImg });
        showToast(editId ? 'Project diperbarui.' : 'Project disimpan.');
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
        previewImg.src = Model.imageUrl(item.img);
        previewBox.classList.remove('hidden');
    } else {
        previewBox.classList.add('hidden');
    }

    document.getElementById('projectFormTitle').textContent = 'Edit Project';
    document.getElementById('projectSubmitBtn').textContent = 'Update Project';
    document.getElementById('projectCancelEditBtn').classList.remove('hidden');
    document.getElementById('projectForm').scrollIntoView({ block: 'nearest' });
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
    if (!confirm('Hapus data ini dari portofolio?')) return;
    const { error } = await deleteRow(supabaseClient, 'projects', id);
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
