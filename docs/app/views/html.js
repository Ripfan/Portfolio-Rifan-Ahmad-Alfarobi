export function escapeHtml(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// A dataset value stays data. Only functions registered by the page may run.
export function bindActions(root, actions) {
    root.addEventListener('click', (event) => {
        const control = event.target.closest('[data-action]');
        if (!control || !root.contains(control)) return;
        const { action, value } = control.dataset;
        if (Object.hasOwn(actions, action)) actions[action](value);
    });
}
