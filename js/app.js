/**
 * app.js
 * Main entry point of the application.
 */

import { calculateAstrology } from './calculator.js';
import { renderResults, setupThemeToggle, downloadAsImage, copyToClipboard, shareResult } from './ui.js';

let currentAstrologyData = null;

// Expose to window for inline onclick handlers in HTML
window.showDetails = function(type) {
    if (!currentAstrologyData) return;
    
    const modalTitle = document.getElementById('infoModalLabel');
    const modalBody = document.getElementById('infoModalBody');
    
    if (type === 'mahabote') {
        const data = currentAstrologyData.mahabote;
        modalTitle.textContent = `မဟာဘုတ်: ${data.my}`;
        modalBody.innerHTML = `<p>${data.details_my}</p>`;
    } else if (type === 'nakhat') {
        const data = currentAstrologyData.nakhat;
        modalTitle.textContent = `နက္ခတ်: ${data.my}`;
        modalBody.innerHTML = `<p>${data.details_my}</p>`;
    }
    
    const infoModal = new bootstrap.Modal(document.getElementById('infoModal'));
    infoModal.show();
};

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Theme Toggle
    setupThemeToggle();

    // Set max date for input to today
    const dateInput = document.getElementById('birthDate');
    const today = new Date().toISOString().split('T')[0];
    
    // Initialize Flatpickr for better UX
    const fp = flatpickr(dateInput, {
        dateFormat: "Y-m-d",
        maxDate: "today",
        altInput: true,
        altFormat: "d - m - Y", // Display format: day - month - year
        disableMobile: "true" // Use flatpickr on mobile too
    });

    // Main Form Submit Event
    const form = document.getElementById('astrologyForm');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const dateString = dateInput.value;
        if (!dateString) return;

        try {
            // Add a brief loading state to button
            const btn = form.querySelector('button');
            const originalText = btn.innerHTML;
            btn.innerHTML = `<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span> Calculating...`;
            btn.disabled = true;

            // Small delay for animation effect
            setTimeout(() => {
                currentAstrologyData = calculateAstrology(dateString);
                renderResults(currentAstrologyData);
                
                // Restore button
                btn.innerHTML = originalText;
                btn.disabled = false;
            }, 500);

        } catch (error) {
            console.error("Calculation Error: ", error);
            alert("Failed to calculate astrology. Please ensure the date is valid.");
            
            // Restore button
            const btn = form.querySelector('button');
            btn.innerHTML = `<span>Calculate Now</span><i class="bi bi-arrow-right ms-2"></i>`;
            btn.disabled = false;
        }
    });

    // Action Buttons Event Listeners
    document.getElementById('btnDownload').addEventListener('click', downloadAsImage);
    
    document.getElementById('btnCopy').addEventListener('click', () => {
        if (currentAstrologyData) copyToClipboard(currentAstrologyData);
    });

    document.getElementById('btnShare').addEventListener('click', () => {
        if (currentAstrologyData) shareResult(currentAstrologyData);
    });

    document.getElementById('btnPrint').addEventListener('click', () => {
        window.print();
    });
});
