document.addEventListener('DOMContentLoaded', function () {

    /* Animera kapacitetsstaplar efter 400ms */
    setTimeout(function () {
        document.querySelectorAll('.cap-fill').forEach(function (el) {
            el.style.width = el.dataset.w + '%';
        });
    }, 400);

    /* Om Chart.js inte kunde laddas finns värdena kvar som text på sidan */
    if (!window.Chart) {
        document.querySelectorAll('.chart-wrap').forEach(function (el) {
            el.textContent = 'Diagrammet kunde inte laddas. Värdena visas ovan.';
        });
        return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        Chart.defaults.animation = false;
    }

    /* Chart.js gemensamma inställningar */
    Chart.defaults.color = '#999';
    Chart.defaults.font.family = "'Segoe UI', sans-serif";

    /* ── Stapeldiagram: volym per period ── */
    var barCtx = document.getElementById('barChart').getContext('2d');
    new Chart(barCtx, {
        type: 'bar',
        data: {
            labels: ['Dag', 'Vecka', 'Månad', 'Halvår', 'År'],
            datasets: [{
                label: 'Ärenden',
                data: [27.5, 137.5, 605, 3025, 6050],
                backgroundColor: [
                    'rgba(0,209,178,0.80)',
                    'rgba(0,209,178,0.68)',
                    'rgba(0,209,178,0.56)',
                    'rgba(0,209,178,0.44)',
                    'rgba(0,209,178,0.32)'
                ],
                borderColor: 'rgba(0,209,178,1)',
                borderWidth: 1.5,
                borderRadius: 6,
                borderSkipped: false
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: '#1e1e1e',
                    borderColor: 'rgba(0,209,178,0.4)',
                    borderWidth: 1,
                    titleColor: '#00d1b2',
                    bodyColor: '#f1f1f1',
                    callbacks: {
                        label: function (ctx) {
                            return ' ' + ctx.parsed.y.toLocaleString('sv-SE') + ' ärenden';
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: { color: 'rgba(255,255,255,0.04)' },
                    ticks: { color: '#999' }
                },
                y: {
                    grid: { color: 'rgba(255,255,255,0.04)' },
                    ticks: {
                        color: '#999',
                        callback: function (v) {
                            return v >= 1000 ? (v / 1000).toLocaleString('sv-SE') + 'k' : v;
                        }
                    }
                }
            },
            animation: Chart.defaults.animation === false ? false : { duration: 900, easing: 'easeOutQuart' }
        }
    });

    /* ── Munkdiagram: fördelning i teamet ── */
    var donutCtx = document.getElementById('donutChart').getContext('2d');
    new Chart(donutCtx, {
        type: 'doughnut',
        data: {
            labels: ['Admin 1 (10)', 'Admin 2 (10)', 'Admin 3 (3,75)', 'Admin 4 (3,75)'],
            datasets: [{
                data: [10, 10, 3.75, 3.75],
                backgroundColor: [
                    'rgba(0,209,178,0.85)',
                    'rgba(0,209,178,0.50)',
                    'rgba(124,124,255,0.80)',
                    'rgba(124,124,255,0.50)'
                ],
                borderColor: '#1e1e1e',
                borderWidth: 3,
                hoverOffset: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '65%',
            plugins: {
                legend: {
                    position: 'bottom',
                    onClick: null,
                    labels: {
                        color: '#aaa',
                        padding: 12,
                        usePointStyle: true,
                        pointStyleWidth: 10,
                        font: { size: 11 }
                    }
                },
                tooltip: {
                    backgroundColor: '#1e1e1e',
                    borderColor: 'rgba(0,209,178,0.4)',
                    borderWidth: 1,
                    titleColor: '#00d1b2',
                    bodyColor: '#f1f1f1',
                    callbacks: {
                        label: function (ctx) {
                            var pct = ((ctx.parsed / 27.5) * 100).toFixed(1);
                            return ' ' + ctx.parsed + ' ärenden/dag  (' + pct + ' %)';
                        }
                    }
                }
            },
            animation: Chart.defaults.animation === false ? false : { duration: 900, easing: 'easeOutQuart' }
        }
    });


    /* Esc stänger informationsrutor i diagrammen */
    document.addEventListener('keydown', function (event) {
        if (event.key !== 'Escape') { return; }
        Object.values(Chart.instances).forEach(function (chart) {
            chart.setActiveElements([]);
            chart.tooltip.setActiveElements([], { x: 0, y: 0 });
            chart.update();
        });
    });

});
