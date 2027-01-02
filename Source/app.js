// ================= PUBLIC PORTFOLIO CONTROLLER (READ-ONLY) =================
const Shared = window.RifanShared;
const supabaseClient = Shared.createSupabaseClientIfReady();
const isLiveSupabase = Boolean(supabaseClient);

let portfolioData = Shared.loadLocalPortfolioData();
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
        const [, adminCheck] = await Promise.all([
            (async () => {
                const res = await Shared.fetchPortfolioDataFromSupabase(supabaseClient);
                if (!res.error && !res.empty && res.data) {
                    portfolioData = {
                        ...res.data,
                        achievements: res.data.achievements === null
                            ? (portfolioData.achievements || [])
                            : res.data.achievements
                    };
                    renderPortfolioAll();
                }
            })(),
            checkAndShowAdminReturnButton()
        ]);
        void adminCheck;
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
    renderExperiences();
    renderSkills();
    renderAchievements();
    renderProjects();
}

function renderExperiences() {
    const container = document.getElementById('experiencesContainer');
    if (!container) return;

    if (portfolioData.experiences.length === 0) {
        container.innerHTML = '<p style="text-align:center;color:#64748b;">Belum ada data experience.</p>';
        return;
    }

    const grouped = {};
    portfolioData.experiences.forEach((item) => {
        const cat = item.category || 'Other';
        if (!grouped[cat]) grouped[cat] = [];
        grouped[cat].push(item);
    });

    container.innerHTML = Object.entries(grouped)
        .map(
            ([category, items]) => `
            <div class="exp-group">
                <div class="exp-category-pill">${Shared.escapeHtml(category)}</div>
                <div class="exp-grid">
                    ${items
                        .map(
                            (exp) => `
                        <div class="exp-item">
                            <span class="exp-year-badge">${Shared.escapeHtml(exp.year)}</span>
                            <h3 class="exp-title">${Shared.escapeHtml(exp.title)}</h3>
                            <p class="exp-subtitle">${Shared.escapeHtml(exp.subtitle)}</p>
                        </div>
                    `
                        )
                        .join('')}
                </div>
            </div>
        `
        )
        .join('');
}

function renderSkills() {
    const container = document.getElementById('skillsContainer');
    if (!container) return;

    if (portfolioData.skills.length === 0) {
        container.innerHTML = '<p style="color:#64748b;font-size:0.9rem;">Belum ada data skill.</p>';
        return;
    }

    container.innerHTML = portfolioData.skills
        .map((skill) => {
            const iconHtml = skill.icon
                ? `<img src="${Shared.escapeAttr(skill.icon)}" alt="${Shared.escapeAttr(skill.name)}" class="skill-pill-icon" loading="lazy" decoding="async" onerror="this.style.display='none'">`
                : `<span class="skill-pill-fallback"><i class="fa-solid fa-star"></i></span>`;

            return `
                <div class="skill-pill" title="${Shared.escapeAttr(skill.desc || skill.name)}">
                    ${iconHtml}
                    <span>${Shared.escapeHtml(skill.name)}</span>
                </div>
            `;
        })
        .join('');
}

function toggleAchCategoryExpand(category) {
    if (expandedAchCategories.has(category)) {
        expandedAchCategories.delete(category);
    } else {
        expandedAchCategories.add(category);
    }
    renderAchievements();
}

function toggleProjectCategoryExpand(category) {
    if (expandedProjectCategories.has(category)) {
        expandedProjectCategories.delete(category);
    } else {
        expandedProjectCategories.add(category);
    }
    renderProjects(0, false);
}

function renderAchievements() {
    const container = document.getElementById('achievementsContainer');
    if (!container) return;

    const list = portfolioData.achievements || [];
    if (list.length === 0) {
        container.innerHTML = '<p style="text-align:center;color:#64748b;">Belum ada data achievement.</p>';
        return;
    }

    const grouped = {};
    list.forEach((item) => {
        const cat = item.category || 'Certification';
        if (!grouped[cat]) grouped[cat] = [];
        grouped[cat].push(item);
    });

    container.innerHTML = Object.entries(grouped)
        .map(([category, items]) => {
            const isExpanded = expandedAchCategories.has(category);
            const visibleItems = isExpanded ? items : items.slice(0, INITIAL_GRID_LIMIT);
            const hasMore = items.length > INITIAL_GRID_LIMIT;
            const moreBtnHtml = hasMore
                ? `<div class="section-more-wrap">
                        <button type="button" class="btn-show-more" onclick="toggleAchCategoryExpand('${Shared.escapeAttr(category)}')">
                            <span>${isExpanded ? 'Tampilkan Lebih Sedikit' : 'Selengkapnya'}</span>
                            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="${isExpanded ? 'rotated' : ''}" aria-hidden="true">
                                <polyline points="6 9 12 15 18 9"></polyline>
                            </svg>
                        </button>
                   </div>`
                : '';

            return `
            <div class="ach-group">
                <h3 class="ach-category-title">${Shared.escapeHtml(category)}</h3>
                <div class="ach-grid">
                    ${visibleItems
                        .map(
                            (ach) => `
                        <article class="ach-card">
                            <div class="ach-img-box">
                                ${
                                    ach.img
                                        ? `<img src="${Shared.escapeAttr(ach.img)}" alt="${Shared.escapeAttr(ach.title)}" loading="lazy" decoding="async">`
                                        : `<div class="ach-img-placeholder"><i class="fa-solid fa-award"></i></div>`
                                }
                            </div>
                            <div class="ach-body">
                                <h4 class="ach-title">${Shared.escapeHtml(ach.title)}</h4>
                                <p class="ach-desc">${Shared.escapeHtml(ach.desc)}</p>
                                <span class="ach-date">${Shared.escapeHtml(ach.date)}</span>
                            </div>
                        </article>
                    `
                        )
                        .join('')}
                </div>
                ${moreBtnHtml}
            </div>
        `;
        })
        .join('');
}

function getVisibleProjectCategoryCount() {
    if (window.innerWidth <= 560) return 2;
    if (window.innerWidth <= 768) return 3;
    return VISIBLE_PROJECT_CATEGORIES;
}

function initProjectFilterBar(scrollBarIntoCenter = false) {
    const filterBar = document.getElementById('projectFilterBar');
    if (!filterBar) return;

    const categoryKeys = Object.keys(Shared.PROJECT_CATEGORY_META);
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
                    const meta = Shared.PROJECT_CATEGORY_META[key];
                    return `
                        <button type="button" class="project-filter-btn" data-category="${key}" onclick="setProjectFilter('${key}')">
                            ${Shared.escapeHtml(meta.label)}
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
    const categoryKeys = Object.keys(Shared.PROJECT_CATEGORY_META);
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
        container.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:#5d658a;padding:30px 0;">Belum ada karya di kategori ini.</p>';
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
            (item, idx) => `
            <button type="button" class="project-item-card ${animClass}" style="--card-delay:${Math.min(idx, 8) * 55}ms" onclick="openProjectDetail('${Shared.escapeAttr(item.id)}')">
                <div class="project-thumb-box">
                    <img src="${Shared.escapeAttr(item.img || Shared.DEFAULT_AVATAR_URL)}" alt="${Shared.escapeAttr(item.title)}" loading="lazy" decoding="async">
                </div>
                <h3 class="project-item-title">${Shared.escapeHtml(item.title)}</h3>
                <p class="project-item-desc">${Shared.escapeHtml(item.desc)}</p>
            </button>
        `
        )
        .join('');

    if (moreWrap) {
        if (items.length > INITIAL_GRID_LIMIT) {
            moreWrap.innerHTML = `
                <button type="button" class="btn-show-more" onclick="toggleProjectCategoryExpand('${Shared.escapeAttr(activeProjectFilter)}')">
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
    const categoryKeys = Object.keys(Shared.PROJECT_CATEGORY_META);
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
    imgEl.src = data.img || Shared.DEFAULT_AVATAR_URL;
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
        const { data: sessionData } = await supabaseClient.auth.getSession();
        if (!sessionData || !sessionData.session) return;

        const { data: userData, error } = await supabaseClient.auth.getUser();
        const user = userData ? userData.user : null;
        if (error || !user || !Shared.isEmailAdmin(user.email)) return;

        const activeTabSession = sessionStorage.getItem('rifan_admin_session_active') === '1';
        const rememberFlag = localStorage.getItem('rifan_admin_remember') !== '0';
        if (!activeTabSession && !rememberFlag) return;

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
