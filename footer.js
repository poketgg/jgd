(function() {
    function initFooterClock() {
        const clockEl = document.getElementById('live-clock');
        const updatedEl = document.getElementById('last-updated');
        if (!clockEl && !updatedEl) return;

        if (updatedEl && document.lastModified) {
            const mod = new Date(document.lastModified);
            if (!isNaN(mod.getTime())) {
                const y = mod.getFullYear();
                const m = String(mod.getMonth() + 1).padStart(2, '0');
                const d = String(mod.getDate()).padStart(2, '0');
                updatedEl.textContent = `최종 업데이트: ${y}-${m}-${d}`;
            }
        }

        function updateClock() {
            const now = new Date();
            clockEl.textContent = new Intl.DateTimeFormat('ko-KR', {
                timeZone: 'Asia/Seoul',
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: false
            }).format(now);
        }

        if (clockEl) {
            updateClock();
            if (!window.__jamgemdongClockTimer) {
                window.__jamgemdongClockTimer = setInterval(updateClock, 1000);
            }
        }
    }

    window.initFooterClock = initFooterClock;
    document.addEventListener('DOMContentLoaded', initFooterClock);
    window.addEventListener('load', initFooterClock);
})();
