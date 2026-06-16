/**
 * ui.js
 * Handles all DOM manipulations, themes, and UI events.
 */

export function renderResults(data) {
    // Show the results section
    const resultContainer = document.getElementById("resultContainer");
    resultContainer.style.display = "block";

    // Populate Basic Info
    document.getElementById("resEngDate").textContent = data.engDate;
    document.getElementById("resMmDate").textContent = data.mmDate;
    document.getElementById("resWeekday").textContent = `${data.weekday} (${data.weekdayMm})`;
    
    // Populate Age & Total Days
    document.getElementById("resAge").textContent = `${data.age.years} နှစ်, ${data.age.months} လ, ${data.age.days} ရက်`;
    document.getElementById("resTotalDays").textContent = `${data.age.totalDays.toLocaleString()} ရက်`;

    // Populate Mahabote
    document.getElementById("resMahabote").textContent = data.mahabote.my;
    document.getElementById("descMahabote").textContent = data.mahabote.desc;
    
    const cardMahabote = document.getElementById("cardMahabote");
    cardMahabote.className = `result-card p-3 rounded h-100 ${data.mahabote.type}`;

    // Populate Nakhat
    document.getElementById("resNakhat").textContent = data.nakhat.my;
    document.getElementById("descNakhat").textContent = data.nakhat.desc;
    
    const cardNakhat = document.getElementById("cardNakhat");
    cardNakhat.className = `result-card p-3 rounded h-100 ${data.nakhat.type}`;

    // Scroll to results on mobile smoothly
    if (window.innerWidth < 992) {
        resultContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

export function showToast(message) {
    const toastMessage = document.getElementById('toastMessage');
    toastMessage.textContent = message;
    
    const toastEl = document.getElementById('appToast');
    const toast = new bootstrap.Toast(toastEl);
    toast.show();
}

export function setupThemeToggle() {
    const btn = document.getElementById('themeToggle');
    const html = document.documentElement;
    const icon = btn.querySelector('i');

    btn.addEventListener('click', () => {
        if (html.getAttribute('data-bs-theme') === 'dark') {
            html.setAttribute('data-bs-theme', 'light');
            icon.classList.remove('bi-sun-fill');
            icon.classList.add('bi-moon-stars-fill');
            document.getElementById('flatpickr-dark-theme').disabled = true;
        } else {
            html.setAttribute('data-bs-theme', 'dark');
            icon.classList.remove('bi-moon-stars-fill');
            icon.classList.add('bi-sun-fill');
            document.getElementById('flatpickr-dark-theme').disabled = false;
        }
    });
}

// Download image using html2canvas
export async function downloadAsImage() {
    const captureArea = document.getElementById('captureArea');
    try {
        const canvas = await html2canvas(captureArea, {
            scale: 2, // Higher resolution
            backgroundColor: document.documentElement.getAttribute('data-bs-theme') === 'dark' ? '#121212' : '#f8f9fa'
        });
        
        const link = document.createElement('a');
        link.download = 'myanmar-astrology-result.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
        showToast("Image downloaded successfully!");
    } catch (error) {
        console.error("Capture failed:", error);
        showToast("Failed to capture image.");
    }
}

// Copy results to clipboard
export function copyToClipboard(data) {
    const textToCopy = `
Myanmar Astrology Calculator
----------------------------
English DOB: ${data.engDate}
Myanmar DOB: ${data.mmDate}
Day Born: ${data.weekday} (${data.weekdayMm})
Age: ${data.age.years} Years, ${data.age.months} Months
Total Days: ${data.age.totalDays}

Mahabote: ${data.mahabote.name} - ${data.mahabote.desc}
Nakhat: ${data.nakhat.name} - ${data.nakhat.desc}
    `.trim();

    navigator.clipboard.writeText(textToCopy).then(() => {
        showToast("Results copied to clipboard!");
    }).catch(err => {
        console.error('Failed to copy: ', err);
        showToast("Failed to copy text.");
    });
}

// Share API (Mobile Web)
export async function shareResult(data) {
    if (navigator.share) {
        try {
            await navigator.share({
                title: 'My Myanmar Astrology Result',
                text: `I was born on a ${data.weekday}. My Mahabote is ${data.mahabote.name} and my Nakhat is ${data.nakhat.name}. Find out yours!`,
                url: window.location.href
            });
            showToast("Shared successfully!");
        } catch (error) {
            console.log('Error sharing', error);
        }
    } else {
        showToast("Web Share API is not supported on this browser.");
    }
}
