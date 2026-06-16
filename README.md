# Myanmar Astrology Calculator (မြန်မာ့ရိုးရာဗေဒင်)

A modern, highly-interactive web application that calculates Myanmar Astrology features such as **Mahabote (မဟာဘုတ်)** and **Nakhat (နက္ခတ်)** based on your Gregorian Date of Birth. The interface is built with a premium glassmorphism design and provides detailed astrological interpretations in the Myanmar language.

## 🌟 Features

- **Accurate Date Conversion:** Converts English (Gregorian) dates into traditional Myanmar dates (e.g., ၁၃၆၈ ခုနှစ်၊ ဝါခေါင် လဆန်း (၀၃) ရက်).
- **Mahabote Calculation:** Calculates your Mahabote sign based on Myanmar Year and Weekday. Includes detailed traditional descriptions of your personality, strengths, and weaknesses.
- **Nakhat Calculation:** Determines your Nakhat (Nat, Lu, or Bilu) based on your Myanmar Year, providing insights into your intrinsic nature.
- **Precise Age Tracker:** Automatically calculates your exact age in Years, Months, and Days, as well as the total number of days you have lived.
- **Modern UI / UX:** 
  - Interactive Date Picker (Flatpickr)
  - Beautiful Glassmorphism Styling
  - Seamless Light / Dark Mode Toggle
  - Custom Modal pop-ups for detailed astrological readings.
- **Export & Sharing:** 
  - **Copy:** Copy results to clipboard.
  - **Download:** Download a beautifully rendered image of your astrological profile (via html2canvas).
  - **Print / Share:** Directly print or invoke native share dialogues on supported devices.

## 🛠️ Technology Stack

- **Core:** HTML5, CSS3, Vanilla JavaScript (ES6 Modules)
- **Styling:** Bootstrap 5, Bootstrap Icons
- **Date Picker:** Flatpickr
- **Libraries:**
  - `ceMmDateTime` (Myanmar Calendar Calculation)
  - `html2canvas` (Image rendering)
- **Fonts:** 'Inter' for English text, 'Padauk' for Myanmar text.

## 🚀 How to Run Locally

Because the project uses ES6 Modules (`type="module"` in script tags), it must be served over an HTTP server (opening `index.html` directly via `file://` protocol will result in CORS errors).

**Using Python (Recommended):**
1. Open your terminal or command prompt.
2. Navigate to the project directory:
   ```bash
   cd path/to/MMBC
   ```
3. Start the built-in Python HTTP server:
   ```bash
   python -m http.server 8000
   ```
4. Open your browser and go to: [http://localhost:8000](http://localhost:8000)

**Using Node.js:**
Alternatively, you can use `npx serve` or any other static web server like Live Server (VS Code Extension).

## 📂 Project Structure

```
MMBC/
│
├── index.html          # Main HTML structure
├── README.md           # Project documentation
│
├── assets/
│   └── favicon.png     # App Favicon
│
├── css/
│   └── style.css       # Glassmorphism and Custom Styles
│
└── js/
    ├── app.js          # Main entry point and event listeners
    ├── calculator.js   # Core orchestration for astrology logic
    ├── mahabote.js     # Mahabote logic and Burmese content
    ├── nakhat.js       # Nakhat logic and Burmese content
    ├── age.js          # Exact age and total days calculation
    └── ui.js           # DOM manipulation and visual updates
```

## 📜 Credits
- Myanmar Date logic is powered by `ceMmDateTime` (Yan Naing Aye).
- Icons provided by Bootstrap Icons.
