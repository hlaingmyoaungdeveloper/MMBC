/**
 * age.js
 * Calculates accurate age details (years, months, days) from a birthdate to the current date.
 */

export function calculateAge(birthDate) {
    const today = new Date();
    const dob = new Date(birthDate);
    
    // Normalize time to midnight to avoid timezone/time-of-day offset issues
    today.setHours(0, 0, 0, 0);
    dob.setHours(0, 0, 0, 0);

    let years = today.getFullYear() - dob.getFullYear();
    let months = today.getMonth() - dob.getMonth();
    let days = today.getDate() - dob.getDate();

    if (days < 0) {
        months -= 1;
        // Get days in the previous month
        const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += prevMonth.getDate();
    }

    if (months < 0) {
        years -= 1;
        months += 12;
    }

    // Calculate total days
    const diffTime = Math.abs(today - dob);
    const totalDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    return {
        years: years,
        months: months,
        days: days,
        totalDays: totalDays
    };
}
