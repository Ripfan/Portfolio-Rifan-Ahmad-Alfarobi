import { escapeHtml } from './html.js';
import { PROJECT_CATEGORY_META } from '../models/portfolio.js';

export const ICON_SVGS = {
    pen: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    trash: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
    star: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    award: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>'
};

export function renderAdminOverview(portfolioData, query) {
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
            meta: `Project • ${PROJECT_CATEGORY_META[p.category]?.label || p.category}`
        })),
        ...portfolioData.experiences.slice(-1).map((e) => ({
            title: e.title,
            meta: `Experience • ${e.category} (${e.year})`
        }))
    ].filter(({ title, meta }) => (title + ' ' + meta).toLowerCase().includes(query));

    if (recentItems.length === 0) {
        feed.innerHTML = '<p class="empty-state">Tidak ada item terbaru yang cocok.</p>';
        return;
    }

    feed.innerHTML = recentItems
        .map(
            (item) => `
            <div class="recent-feed-item">
                <strong>${escapeHtml(item.title)}</strong>
                <span>${escapeHtml(item.meta)}</span>
            </div>
        `
        )
        .join('');
}
