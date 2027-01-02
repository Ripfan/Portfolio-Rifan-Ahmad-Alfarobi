import { renderExperiences, renderSkills, renderAchievements } from '../views/portfolio.js';
import { createClient, getAdmin } from '../models/client.js';
import * as Model from '../models/portfolio.js';
import { bindActions, escapeHtml } from '../views/html.js';

const supabaseClient = createClient();
const isLiveSupabase = Boolean(supabaseClient);
let portfolioData = Model.DEFAULT_PORTFOLIO_DATA;
let activeProjectFilter = 'logo';
let projectCategoryOffset = 0;
const VISIBLE_PROJECT_CATEGORIES = 4;
const INITIAL_GRID_LIMIT = 3;
const expandedAchCategories = new Set();
const expandedProjectCategories = new Set();
let currentProjectCategory = 'logo';
let currentProjectIndex = 0;

// ================= SCROLL & INIT =================
const SECTION_HASHES = new Set(['#home', '#profil', '#experiences', '#achievements', '#project']);

if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}

function resetScrollToHomeIfAppropriate() {
    const hash = (window.location.hash || '').toLowerCase();
    if (hash && !SECTION_HASHES.has(hash)) return;

    const navEntry = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
    const isReload = navEntry ? navEntry.type === 'reload' : false;

    if (!hash || isReload) {
        if (hash && isReload) {
            history.replaceState(null, '', window.location.pathname + window.location.search);
        }
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
}

document.addEventListener('DOMContentLoaded', async () => {
    resetScrollToHomeIfAppropriate();
    bindActions(document.body, {
        toggleMenu, closeModal, nextProject, prevProject, setProjectFilter, openProjectDetail,
        toggleAchCategoryExpand, toggleProjectCategoryExpand,
        shift: (value) => shiftProjectCategories(Number(value))
    });
    document.getElementById('projectModal').addEventListener('click', handleModalBackdropClick);
    document.getElementById('skillsContainer').addEventListener('error', (event) => {
        if (event.target.matches('img')) event.target.hidden = true;
    }, true);

    document.querySelectorAll('.nav-link, .footer-links a, .btn-more').forEach((link) => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href') || '';
            if (!href.startsWith('#')) return;
            const target = document.querySelector(href);
            if (!target) return;
            e.preventDefault();
            closeMobileMenu();
            if (href === '#home') {
                window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
            } else {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    renderPortfolioAll();

    if (isLiveSupabase) {
        void checkAndShowAdminReturnButton();
        const res = await Model.fetchPortfolioDataFromSupabase(supabaseClient);
        if (!res.error && res.data) {
            portfolioData = res.data;
            renderPortfolioAll();
        }
        resetScrollToHomeIfAppropriate();
    }

    let scrollTicking = false;
    window.addEventListener(
        'scroll',
        () => {
            if (scrollTicking) return;
            scrollTicking = true;
            requestAnimationFrame(() => {
                const navbar = document.getElementById('mainNavbar');
                if (navbar) {
                    navbar.classList.toggle('scrolled', window.scrollY > 60);
                }
                scrollTicking = false;
            });
        },
        { passive: true }
    );

    document.addEventListener('click', (event) => {
        const navMenu = document.getElementById('navMenu');
        const hamburger = document.getElementById('hamburgerBtn');
        if (
            navMenu &&
            navMenu.classList.contains('active') &&
            !navMenu.contains(event.target) &&
            (!hamburger || !hamburger.contains(event.target))
        ) {
            navMenu.classList.remove('active');
        }
    });

    document.addEventListener('keydown', (event) => {
        const modal = document.getElementById('projectModal');
        if (modal && modal.style.display === 'flex') {
            if (event.key === 'Escape') closeModal();
            if (event.key === 'ArrowRight') nextProject();
            if (event.key === 'ArrowLeft') prevProject();
        }
    });

    window.addEventListener('resize', () => {
        initProjectFilterBar(false);
    });
});

// ================= PORTFOLIO RENDERING =================
function renderPortfolioAll() {
    renderExperiences(portfolioData);
    renderSkills(portfolioData);
    renderAchievements(portfolioData, expandedAchCategories, INITIAL_GRID_LIMIT);
    renderProjects();
}

function toggleAchCategoryExpand(category) {
    if (expandedAchCategories.has(category)) {
        expandedAchCategories.delete(category);
    } else {
        expandedAchCategories.add(category);
    }
    renderAchievements(portfolioData, expandedAchCategories, INITIAL_GRID_LIMIT);
}

function toggleProjectCategoryExpand(category) {
    if (expandedProjectCategories.has(category)) {
        expandedProjectCategories.delete(category);
    } else {
        expandedProjectCategories.add(category);
    }
    renderProjects(0, false);
}

function getVisibleProjectCategoryCount() {
    if (window.innerWidth <= 560) return 2;
    if (window.innerWidth <= 768) return 3;
    return VISIBLE_PROJECT_CATEGORIES;
}

function initProjectFilterBar(scrollBarIntoCenter = false) {
    const filterBar = document.getElementById('projectFilterBar');
    if (!filterBar) return;

    const categoryKeys = Object.keys(Model.PROJECT_CATEGORY_META);
    if (!categoryKeys.includes(activeProjectFilter)) {
        activeProjectFilter = categoryKeys[0];
    }

    const visibleCount = getVisibleProjectCategoryCount();
    const maxOffset = Math.max(0, categoryKeys.length - visibleCount);
    projectCategoryOffset = Math.max(0, Math.min(projectCategoryOffset, maxOffset));

    const activeIdx = categoryKeys.indexOf(activeProjectFilter);
    if (activeIdx < projectCategoryOffset) {
        projectCategoryOffset = activeIdx;
    } else if (activeIdx >= projectCategoryOffset + visibleCount) {
        projectCategoryOffset = activeIdx - visibleCount + 1;
    }

    const visibleKeys = categoryKeys.slice(
        projectCategoryOffset,
        projectCategoryOffset + visibleCount
    );

    const renderedKeys = Array.from(filterBar.querySelectorAll('.project-filter-btn')).map(
        (btn) => btn.dataset.category
    );
    const needsRebuild =
        renderedKeys.length !== visibleKeys.length ||
        visibleKeys.some((k, idx) => renderedKeys[idx] !== k);

    if (needsRebuild || !filterBar.querySelector('.project-filter-indicator')) {
        filterBar.innerHTML =
            '<span class="project-filter-indicator" aria-hidden="true"></span>' +
            visibleKeys
                .map((key) => {
                    const meta = Model.PROJECT_CATEGORY_META[key];
                    return `
                        <button type="button" class="project-filter-btn" data-category="${key}" data-action="setProjectFilter" data-value="${key}">
                            ${escapeHtml(meta.label)}
                        </button>
                    `;
                })
                .join('');
    }

    filterBar.querySelectorAll('.project-filter-btn').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.category === activeProjectFilter);
    });

    const prevBtn = document.getElementById('projectCatPrev');
    const nextBtn = document.getElementById('projectCatNext');
    if (prevBtn) prevBtn.disabled = projectCategoryOffset <= 0;
    if (nextBtn) nextBtn.disabled = projectCategoryOffset >= maxOffset;

    requestAnimationFrame(() => updateProjectFilterIndicator(scrollBarIntoCenter));
}

function updateProjectFilterIndicator(scrollBarIntoCenter = false) {
    const filterBar = document.getElementById('projectFilterBar');
    if (!filterBar) return;
    const indicator = filterBar.querySelector('.project-filter-indicator');
    const activeBtn = filterBar.querySelector('.project-filter-btn.active');
    const buttons = Array.from(filterBar.querySelectorAll('.project-filter-btn'));
    if (!indicator || !activeBtn || buttons.length === 0) return;

    const firstTop = buttons[0].offsetTop;
    const isWrapped = buttons.some((b) => Math.abs(b.offsetTop - firstTop) > 4);
    filterBar.classList.toggle('wrapped', isWrapped);

    if (isWrapped) {
        indicator.style.opacity = '0';
        return;
    }

    indicator.style.width = `${activeBtn.offsetWidth}px`;
    indicator.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
    indicator.style.opacity = '1';

    if (scrollBarIntoCenter && filterBar.scrollWidth > filterBar.clientWidth) {
        const targetLeft = activeBtn.offsetLeft - (filterBar.clientWidth - activeBtn.offsetWidth) / 2;
        filterBar.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }
}

function shiftProjectCategories(delta) {
    const categoryKeys = Object.keys(Model.PROJECT_CATEGORY_META);
    const visibleCount = getVisibleProjectCategoryCount();
    const maxOffset = Math.max(0, categoryKeys.length - visibleCount);
    const nextOffset = Math.max(0, Math.min(maxOffset, projectCategoryOffset + delta));
    if (nextOffset === projectCategoryOffset) return;

    const oldActiveIdx = categoryKeys.indexOf(activeProjectFilter);
    projectCategoryOffset = nextOffset;

    const visibleKeys = categoryKeys.slice(
        projectCategoryOffset,
        projectCategoryOffset + visibleCount
    );

    let animateDir = 0;
    if (!visibleKeys.includes(activeProjectFilter)) {
        activeProjectFilter = delta > 0 ? visibleKeys[visibleKeys.length - 1] : visibleKeys[0];
        const newActiveIdx = categoryKeys.indexOf(activeProjectFilter);
        animateDir = newActiveIdx >= oldActiveIdx ? 1 : -1;
    }

    renderProjects(animateDir, true);
}

function renderProjects(animateDirection = 0, scrollBarIntoCenter = false) {
    const container = document.getElementById('projectsContainer');
    const moreWrap = document.getElementById('projectsMoreWrap');
    if (!container) return;

    initProjectFilterBar(scrollBarIntoCenter);

    const items = portfolioData.projects.filter((p) => p.category === activeProjectFilter);
    if (items.length === 0) {
        container.innerHTML = '<p class="empty-state">Belum ada karya di kategori ini.</p>';
        if (moreWrap) {
            moreWrap.innerHTML = '';
            moreWrap.classList.add('hidden');
        }
        return;
    }

    const isExpanded = expandedProjectCategories.has(activeProjectFilter);
    const visibleItems = isExpanded ? items : items.slice(0, INITIAL_GRID_LIMIT);

    const enterX = animateDirection > 0 ? '26px' : animateDirection < 0 ? '-26px' : '0px';
    container.style.setProperty('--enter-x', enterX);

    const animClass = animateDirection !== 0 ? 'animating' : '';
    container.innerHTML = visibleItems
        .map(
            (item) => `
            <button type="button" class="project-item-card ${animClass}" data-action="openProjectDetail" data-value="${escapeHtml(item.id)}">
                <div class="project-thumb-box">
                    <img src="${escapeHtml(Model.imageUrl(item.img || Model.DEFAULT_AVATAR_URL))}" alt="${escapeHtml(item.title)}" loading="lazy" decoding="async">
                </div>
                <h3 class="project-item-title">${escapeHtml(item.title)}</h3>
                <p class="project-item-desc">${escapeHtml(item.desc)}</p>
            </button>
        `
        )
        .join('');

    if (moreWrap) {
        if (items.length > INITIAL_GRID_LIMIT) {
            moreWrap.innerHTML = `
                <button type="button" class="btn-show-more" data-action="toggleProjectCategoryExpand" data-value="${escapeHtml(activeProjectFilter)}">
                    <span>${isExpanded ? 'Tampilkan Lebih Sedikit' : 'Selengkapnya'}</span>
                    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="${isExpanded ? 'rotated' : ''}" aria-hidden="true">
                        <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                </button>
            `;
            moreWrap.classList.remove('hidden');
        } else {
            moreWrap.innerHTML = '';
            moreWrap.classList.add('hidden');
        }
    }
}

function setProjectFilter(categoryKey) {
    if (categoryKey === activeProjectFilter) return;
    const categoryKeys = Object.keys(Model.PROJECT_CATEGORY_META);
    const oldIdx = categoryKeys.indexOf(activeProjectFilter);
    const newIdx = categoryKeys.indexOf(categoryKey);
    const direction = newIdx >= oldIdx ? 1 : -1;

    activeProjectFilter = categoryKey;
    renderProjects(direction, true);
}

// ================= PROJECT MODAL =================
function openProjectDetail(projectId) {
    const items = portfolioData.projects.filter((p) => p.category === activeProjectFilter);
    const idx = items.findIndex((p) => String(p.id) === String(projectId));
    if (idx === -1) return;
    currentProjectCategory = activeProjectFilter;
    currentProjectIndex = idx;
    updateModalContent('next');
    document.getElementById('projectModal').style.display = 'flex';
}

function openCategory(categoryKey) {
    activeProjectFilter = categoryKey;
    renderProjects();
    const items = portfolioData.projects.filter((p) => p.category === categoryKey);
    if (items.length === 0) {
        showToast('Belum ada karya di kategori ini.');
        return;
    }
    currentProjectCategory = categoryKey;
    currentProjectIndex = 0;
    updateModalContent('next');
    document.getElementById('projectModal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('projectModal').style.display = 'none';
}

function handleModalBackdropClick(event) {
    if (event.target.id === 'projectModal') {
        closeModal();
    }
}

function nextProject() {
    const items = portfolioData.projects.filter((p) => p.category === currentProjectCategory);
    if (items.length === 0) return;
    currentProjectIndex = (currentProjectIndex + 1) % items.length;
    updateModalContent('next');
}

function prevProject() {
    const items = portfolioData.projects.filter((p) => p.category === currentProjectCategory);
    if (items.length === 0) return;
    currentProjectIndex = (currentProjectIndex - 1 + items.length) % items.length;
    updateModalContent('prev');
}

function updateModalContent(direction = 'next') {
    const items = portfolioData.projects.filter((p) => p.category === currentProjectCategory);
    const data = items[currentProjectIndex];
    if (!data) return;

    document.getElementById('modalTitle').textContent = data.title;
    document.getElementById('modalDesc').textContent = data.desc;
    document.getElementById('modalTools').textContent = data.tools || '-';
    document.getElementById('modalRole').textContent = data.role || 'Graphic Designer';
    document.getElementById('modalCounter').textContent = `${currentProjectIndex + 1} / ${items.length}`;

    const imgEl = document.getElementById('modalImg');
    const imgBox = imgEl.parentElement;
    if (imgBox) imgBox.classList.add('is-loading');
    imgEl.classList.remove('slide-next-anim', 'slide-prev-anim');
    imgEl.style.opacity = '0';
    imgEl.onload = function () {
        if (imgBox) imgBox.classList.remove('is-loading');
        void imgEl.offsetWidth;
        imgEl.style.opacity = '1';
        imgEl.classList.add(direction === 'next' ? 'slide-next-anim' : 'slide-prev-anim');
    };
    imgEl.onerror = function () {
        if (imgBox) imgBox.classList.remove('is-loading');
        imgEl.style.opacity = '1';
    };
    imgEl.decoding = 'async';
    imgEl.src = Model.imageUrl(data.img || Model.DEFAULT_AVATAR_URL);
}

// ================= NAVIGATION & UTILITIES =================
function toggleMenu() {
    document.getElementById('navMenu').classList.toggle('active');
}

function closeMobileMenu() {
    document.getElementById('navMenu').classList.remove('active');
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

async function checkAndShowAdminReturnButton() {
    if (!supabaseClient) return;
    try {
        if (!await getAdmin(supabaseClient)) return;
        if (document.getElementById('adminReturnFab')) return;

        const btn = document.createElement('a');
        btn.id = 'adminReturnFab';
        btn.className = 'admin-return-fab';
        btn.href = 'admin/';
        btn.innerHTML = `
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M19 12H5"/>
                <polyline points="12 19 5 12 12 5"/>
            </svg>
            <span>Dashboard Admin</span>
        `;
        document.body.appendChild(btn);
    } catch (e) {
        // Stay hidden for public visitors
    }
}
