// Import Bootstrap JavaScript
import 'bootstrap';

// Import Popper.js (required for Bootstrap dropdowns, popovers, tooltips)
import '@popperjs/core';

// Your custom JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize tooltips
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // Initialize popovers
    var popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
    var popoverList = popoverTriggerList.map(function (popoverTriggerEl) {
        return new bootstrap.Popover(popoverTriggerEl);
    });

    // Auto-dismiss alerts after 5 seconds
    setTimeout(function() {
        const alerts = document.querySelectorAll('.alert:not(.alert-permanent)');
        alerts.forEach(alert => {
            const bsAlert = new bootstrap.Alert(alert);
            bsAlert.close();
        });
    }, 5000);

    // Add loading states to buttons
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', function() {
            const submitBtn = this.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<span class="loading-spinner"></span> Loading...';
            }
        });
    });
});

// Global functions for the bookmark manager
window.BookmarkManager = {
    // Copy URL to clipboard
    copyToClipboard: function(text) {
        navigator.clipboard.writeText(text).then(function() {
            // Show success message
            const toast = new bootstrap.Toast(document.getElementById('copyToast'));
            const toastBody = document.querySelector('#copyToast .toast-body');
            toastBody.textContent = 'URL copied to clipboard!';
            toast.show();
        }).catch(function(err) {
            console.error('Failed to copy: ', err);
        });
    },

    // Toggle bookmark favorite status
    toggleFavorite: function(bookmarkId) {
        // This will be implemented with AJAX later
        console.log('Toggling favorite for bookmark:', bookmarkId);
    },

    // Extract domain from URL
    extractDomain: function(url) {
        try {
            const domain = new URL(url).hostname.replace('www.', '');
            return domain;
        } catch (e) {
            return url;
        }
    }
};