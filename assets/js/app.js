// Global App Functions (Bootstrap-friendly)

function checkLogin() {
    // placeholder: do not redirect during local development
    return true;
}

function getUserType() {
    return localStorage.getItem('userType') || 'admin';
}

function logout() {
    localStorage.clear();
    window.location.href = '../../index.html';
}

// Sidebar toggle for mobile: shows/hides sidebar and an overlay element
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    let overlay = document.getElementById('sidebarOverlay');
    if (!sidebar) return;

    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'sidebarOverlay';
        overlay.style.position = 'fixed';
        overlay.style.inset = '0';
        overlay.style.background = 'rgba(0,0,0,0.4)';
        overlay.style.zIndex = '900';
        document.body.appendChild(overlay);
        overlay.addEventListener('click', closeSidebar);
    }

    const hidden = sidebar.classList.contains('d-none');
    sidebar.classList.toggle('d-none', !hidden);
    overlay.style.display = hidden ? 'block' : 'none';
}

function closeSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    if (sidebar) sidebar.classList.add('d-none');
    if (overlay) overlay.style.display = 'none';
}

// Simple helpers for modals using Bootstrap's Modal API
function openModal(modalId) {
    const el = document.getElementById(modalId);
    if (el) new bootstrap.Modal(el).show();
}

function closeModal(modalId) {
    const el = document.getElementById(modalId);
    if (el) {
        const inst = bootstrap.Modal.getInstance(el);
        if (inst) inst.hide();
    }
}

// Format helpers
function formatCurrency(value) {
    return new Intl.NumberFormat('pt-AO', { style: 'currency', currency: 'AOA' }).format(value);
}

function formatDate(date) {
    return new Intl.DateTimeFormat('pt-AO').format(new Date(date));
}

// Generic client-side table filter (text contained in row)
function attachTableFilter(inputSelector, tbodySelector) {
    const input = document.querySelector(inputSelector);
    const tbody = document.querySelector(tbodySelector);
    if (!input || !tbody) return;
    input.addEventListener('input', function () {
        const q = input.value.trim().toLowerCase();
        Array.from(tbody.rows).forEach(row => {
            const text = row.textContent.toLowerCase();
            row.style.display = q === '' || text.includes(q) ? '' : 'none';
        });
    });
}

document.addEventListener('DOMContentLoaded', function() {
    // Attach overlay close if overlay exists
    const overlay = document.getElementById('sidebarOverlay');
    if (overlay) overlay.addEventListener('click', closeSidebar);
});

// Initialize page
checkLogin();
