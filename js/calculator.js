/**
 * calculator.js
 * Orchestrates the calculations for Mahabote, Nakhat, Age, and Myanmar Date.
 */

import { calculateAge } from './age.js';
import { getMahabote } from './mahabote.js';
import { getNakhat } from './nakhat.js';

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MM_WEEKDAYS = ["တနင်္ဂနွေ", "တနင်္လာ", "အင်္ဂါ", "ဗုဒ္ဓဟူး", "ကြာသပတေး", "သောကြာ", "စနေ"];
const MM_MONTHS = ["First Waso", "Tagu", "Kason", "Nayon", "Waso", "Wagaung", "Tawthalin", "Thadingyut", "Tazaungmon", "Nadaw", "Pyatho", "Tabodwe", "Tabaung", "Late Tagu", "Late Kason"];
const MM_MONTHS_MY = ["ပထမ ဝါဆို", "တန်ခူး", "ကဆုန်", "နယုန်", "ဝါဆို", "ဝါခေါင်", "တော်သလင်း", "သီတင်းကျွတ်", "တန်ဆောင်မုန်း", "နတ်တော်", "ပြာသို", "တပို့တွဲ", "တပေါင်း", "နှောင်းတန်ခူး", "နှောင်းကဆုန်"];


export function calculateAstrology(dateString) {
    const jsDate = new Date(dateString);
    if (isNaN(jsDate.getTime())) {
        throw new Error("Invalid date provided.");
    }

    const ageDetails = calculateAge(dateString);
    const weekdayIndex = jsDate.getDay(); // 0 (Sun) to 6 (Sat)
    const engYear = jsDate.getFullYear();
    const engMonth = jsDate.getMonth() + 1;
    const engDay = jsDate.getDate();

    let myanmarYear;
    let myanmarDateStr = "";

    // Attempt to use the ceMmDateTime library if available
    if (typeof ceDateTime !== 'undefined' && typeof ceMmDateTime !== 'undefined') {
        try {
            const jd = ceDateTime.w2j(engYear, engMonth, engDay);
            // Get Myanmar Calendar details directly from julian day
            const mmDateData = ceMmDateTime.j2m(jd);
            myanmarYear = mmDateData.my;
            
            // Format Myanmar Date: (e.g., 1367 Waso Waxing 02)
            const d = mmDateData.md;
            let phaseStr = "";
            if (d < 15) {
                phaseStr = `Waxing ${String(d).padStart(2, '0')}`;
            } else if (d === 15) {
                phaseStr = "Full Moon";
            } else if (d > 15) {
                const wday = d - 15;
                phaseStr = `Waning ${String(wday).padStart(2, '0')}`;
            }
            
            const monthName = MM_MONTHS[mmDateData.mm] || "Unknown Month";
            myanmarDateStr = `${myanmarYear} ${monthName} ${phaseStr}`;
        } catch (e) {
            console.warn("ceMmDateTime library failed or API changed, using fallback logic.");
            myanmarYear = calculateApproxMyanmarYear(engYear, engMonth, engDay);
            myanmarDateStr = "Year " + myanmarYear;
        }
    } else {
        console.warn("ceMmDateTime library not loaded, using fallback logic.");
        myanmarYear = calculateApproxMyanmarYear(engYear, engMonth, engDay);
        myanmarDateStr = "Year " + myanmarYear;
    }

    const mahabote = getMahabote(myanmarYear, weekdayIndex);
    const nakhat = getNakhat(myanmarYear);

    const engDateStr = `${String(engDay).padStart(2, '0')} - ${String(engMonth).padStart(2, '0')} - ${engYear}`;

    return {
        engDate: engDateStr,
        mmDate: myanmarDateStr,
        mmYear: myanmarYear,
        weekday: WEEKDAYS[weekdayIndex],
        weekdayMm: MM_WEEKDAYS[weekdayIndex],
        age: ageDetails,
        mahabote: mahabote,
        nakhat: nakhat
    };
}

// Fallback logic for Myanmar Year if library fails
function calculateApproxMyanmarYear(engYear, engMonth, engDay) {
    let myanmarYear = engYear - 638;
    // Myanmar New Year usually falls mid-April (approx April 16/17)
    // If the date is before April 16, it is considered the previous Myanmar year.
    if (engMonth < 4 || (engMonth === 4 && engDay < 17)) {
        myanmarYear -= 1;
    }
    return myanmarYear;
}
