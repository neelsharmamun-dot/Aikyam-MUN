/* =====================================
   AIKYAM MUN 2026
   COUNTDOWN
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    const targetDate = new Date("September 4, 2026 09:00:00").getTime();

    const days = document.getElementById("days");
    const hours = document.getElementById("hours");
    const minutes = document.getElementById("minutes");
    const seconds = document.getElementById("seconds");

    function updateCountdown() {

        const now = new Date().getTime();

        const distance = targetDate - now;

        if (distance <= 0) {

            if (days) days.textContent = "00";
            if (hours) hours.textContent = "00";
            if (minutes) minutes.textContent = "00";
            if (seconds) seconds.textContent = "00";

            clearInterval(timer);

            return;

        }

        const day = Math.floor(distance / (1000 * 60 * 60 * 24));

        const hour = Math.floor(
            (distance % (1000 * 60 * 60 * 24))
            / (1000 * 60 * 60)
        );

        const minute = Math.floor(
            (distance % (1000 * 60 * 60))
            / (1000 * 60)
        );

        const second = Math.floor(
            (distance % (1000 * 60))
            / 1000
        );

        if (days) days.textContent = String(day).padStart(2, "0");
        if (hours) hours.textContent = String(hour).padStart(2, "0");
        if (minutes) minutes.textContent = String(minute).padStart(2, "0");
        if (seconds) seconds.textContent = String(second).padStart(2, "0");

    }

    updateCountdown();

    const timer = setInterval(updateCountdown, 1000);

});