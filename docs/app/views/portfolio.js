import { imageUrl } from '../models/portfolio.js';
import { escapeHtml } from './html.js';

export function renderExperiences(portfolioData) {
    const container = document.getElementById('experiencesContainer');
    if (!container) return;

    if (portfolioData.experiences.length === 0) {
        container.innerHTML = '<p class="empty-state">Belum ada data experience.</p>';
        return;
    }

    const grouped = Object.create(null);
    portfolioData.experiences.forEach((item) => {
        const cat = item.category || 'Other';
        if (!grouped[cat]) grouped[cat] = [];
        grouped[cat].push(item);
    });

    container.innerHTML = Object.entries(grouped)
        .map(
            ([category, items]) => `
            <div class="exp-group">
                <div class="exp-category-pill">${escapeHtml(category)}</div>
                <div class="exp-grid">
                    ${items
                        .map(
                            (exp) => `
                        <div class="exp-item">
                            <span class="exp-year-badge">${escapeHtml(exp.year)}</span>
                            <h3 class="exp-title">${escapeHtml(exp.title)}</h3>
                            <p class="exp-subtitle">${escapeHtml(exp.subtitle)}</p>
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

export function renderSkills(portfolioData) {
    const container = document.getElementById('skillsContainer');
    if (!container) return;

    if (portfolioData.skills.length === 0) {
        container.innerHTML = '<p class="empty-state">Belum ada data skill.</p>';
        return;
    }

    container.innerHTML = portfolioData.skills
        .map((skill) => {
            const iconHtml = skill.icon
                ? `<img src="${escapeHtml(imageUrl(skill.icon))}" alt="${escapeHtml(skill.name)}" class="skill-pill-icon" loading="lazy" decoding="async">`
                : `<span class="skill-pill-fallback"><i class="fa-solid fa-star"></i></span>`;

            return `
                <div class="skill-pill" title="${escapeHtml(skill.desc || skill.name)}">
                    ${iconHtml}
                    <span>${escapeHtml(skill.name)}</span>
                </div>
            `;
        })
        .join('');
}

export function renderAchievements(portfolioData, expandedAchCategories, INITIAL_GRID_LIMIT) {
    const container = document.getElementById('achievementsContainer');
    if (!container) return;

    const list = portfolioData.achievements || [];
    if (list.length === 0) {
        container.innerHTML = '<p class="empty-state">Belum ada data achievement.</p>';
        return;
    }

    const grouped = Object.create(null);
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
                        <button type="button" class="btn-show-more" data-action="toggleAchCategoryExpand" data-value="${escapeHtml(category)}">
                            <span>${isExpanded ? 'Tampilkan Lebih Sedikit' : 'Selengkapnya'}</span>
                            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="${isExpanded ? 'rotated' : ''}" aria-hidden="true">
                                <polyline points="6 9 12 15 18 9"></polyline>
                            </svg>
                        </button>
                   </div>`
                : '';

            return `
            <div class="ach-group">
                <h3 class="ach-category-title">${escapeHtml(category)}</h3>
                <div class="ach-grid">
                    ${visibleItems
                        .map(
                            (ach) => `
                        <article class="ach-card">
                            <div class="ach-img-box">
                                ${
                                    ach.img
                                        ? `<img src="${escapeHtml(imageUrl(ach.img))}" alt="${escapeHtml(ach.title)}" loading="lazy" decoding="async">`
                                        : `<div class="ach-img-placeholder"><i class="fa-solid fa-award"></i></div>`
                                }
                            </div>
                            <div class="ach-body">
                                <h4 class="ach-title">${escapeHtml(ach.title)}</h4>
                                <p class="ach-desc">${escapeHtml(ach.desc)}</p>
                                <span class="ach-date">${escapeHtml(ach.date)}</span>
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
