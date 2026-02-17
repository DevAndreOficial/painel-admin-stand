// Global App Functions

// Check if user is logged in
/*
function checkLogin() {
    if (!localStorage.getItem('isLoggedIn')) {
        window.location.href = '../../index.html';
    }
}
*/

// Get user type
function getUserType() {
    return localStorage.getItem('userType') || 'admin';
}

// Logout
function logout() {
    localStorage.clear();
    window.location.href = '../../index.html';
}

// Toggle Sidebar
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    
    if (sidebar) {
        sidebar.classList.toggle('translate-x-0');
        sidebar.classList.toggle('-translate-x-full');
        
        if (overlay) {
            overlay.classList.toggle('hidden');
        }
    }
}

// Close Sidebar
function closeSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    
    if (sidebar) {
        sidebar.classList.add('-translate-x-full');
        sidebar.classList.remove('translate-x-0');
        
        if (overlay) {
            overlay.classList.add('hidden');
        }
    }
}

// Toggle Modal
function toggleModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.toggle('hidden');
    }
}

// Open Modal
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('hidden');
    }
}

// Close Modal
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('hidden');
    }
}

// Toggle Dropdown
function toggleDropdown(dropdownId) {
    const dropdown = document.getElementById(dropdownId);
    if (dropdown) {
        dropdown.classList.toggle('hidden');
    }
}

// Close all dropdowns
function closeAllDropdowns() {
    const dropdowns = document.querySelectorAll('[id$="Dropdown"]');
    dropdowns.forEach(dropdown => {
        dropdown.classList.add('hidden');
    });
}

// Format Currency
function formatCurrency(value) {
    return new Intl.NumberFormat('pt-AO', {
        style: 'currency',
        currency: 'AOA'
    }).format(value);
}

// Format Date
function formatDate(date) {
    return new Intl.DateTimeFormat('pt-AO').format(new Date(date));
}

// Export PDF (Simulation)
function exportPDF(filename) {
    alert(`Exportação de PDF simulada: ${filename}`);
}

// Close sidebar when clicking outside
document.addEventListener('DOMContentLoaded', function() {
    const sidebarOverlay = document.getElementById('sidebarOverlay');
    if (sidebarOverlay) {
        sidebarOverlay.addEventListener('click', closeSidebar);
    }

    // Close dropdowns when clicking elsewhere
    document.addEventListener('click', function(event) {
        if (!event.target.closest('[class*="dropdown"]')) {
            closeAllDropdowns();
        }
    });

    // Close modals when clicking overlay
    const modals = document.querySelectorAll('[id$="Modal"]');
    modals.forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.classList.add('hidden');
            }
        });
    });
});

// Initialize page
checkLogin();
