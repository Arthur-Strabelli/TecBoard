// Renders the application performance metrics chart on the TecBoard landing page.
// Data comes from the mock API exposed at window.TecBoardMockApi.

(function () {
    var chartInstance = null;

    function formatStat(value, suffix) {
        return value + suffix;
    }

    function updateStats(data) {
        var cpu = data.cpu[data.cpu.length - 1];
        var mem = data.memory[data.memory.length - 1];
        var rt = data.responseTime[data.responseTime.length - 1];

        document.getElementById("stat-cpu").textContent = formatStat(cpu, "%");
        document.getElementById("stat-memory").textContent = formatStat(mem, "%");
        document.getElementById("stat-response").textContent = formatStat(rt, " ms");
    }

    function buildDatasets(data) {
        return [
            {
                label: "CPU (%)",
                data: data.cpu,
                borderColor: "#FF4D4D",
                backgroundColor: "rgba(255, 77, 77, 0.15)",
                tension: 0.35,
                fill: true,
                yAxisID: "yPercent"
            },
            {
                label: "Memória (%)",
                data: data.memory,
                borderColor: "#9747FF",
                backgroundColor: "rgba(151, 71, 255, 0.15)",
                tension: 0.35,
                fill: true,
                yAxisID: "yPercent"
            },
            {
                label: "Tempo de resposta (ms)",
                data: data.responseTime,
                borderColor: "#4DD0E1",
                backgroundColor: "rgba(77, 208, 225, 0.15)",
                tension: 0.35,
                fill: false,
                yAxisID: "yMs"
            }
        ];
    }

    function renderChart(data) {
        var canvas = document.getElementById("metrics-chart");
        if (!canvas || typeof Chart === "undefined") {
            return;
        }

        var config = {
            type: "line",
            data: { labels: data.labels, datasets: buildDatasets(data) },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: { mode: "index", intersect: false },
                plugins: {
                    legend: {
                        labels: { color: "#F5F5F5", font: { family: "Poppins-Regular, sans-serif" } }
                    },
                    tooltip: {
                        backgroundColor: "#1a1d24",
                        titleColor: "#F5F5F5",
                        bodyColor: "#F5F5F5",
                        borderColor: "#2a2d34",
                        borderWidth: 1
                    }
                },
                scales: {
                    x: {
                        ticks: { color: "#B5B5B5" },
                        grid: { color: "rgba(255, 255, 255, 0.05)" }
                    },
                    yPercent: {
                        type: "linear",
                        position: "left",
                        min: 0,
                        max: 100,
                        title: { display: true, text: "Uso (%)", color: "#B5B5B5" },
                        ticks: { color: "#B5B5B5" },
                        grid: { color: "rgba(255, 255, 255, 0.05)" }
                    },
                    yMs: {
                        type: "linear",
                        position: "right",
                        min: 0,
                        title: { display: true, text: "ms", color: "#B5B5B5" },
                        ticks: { color: "#B5B5B5" },
                        grid: { drawOnChartArea: false }
                    }
                }
            }
        };

        if (chartInstance) {
            chartInstance.data.labels = data.labels;
            chartInstance.data.datasets = buildDatasets(data);
            chartInstance.update();
        } else {
            chartInstance = new Chart(canvas.getContext("2d"), config);
        }
    }

    function load() {
        var status = document.getElementById("metrics-status");
        if (status) status.textContent = "Carregando métricas...";

        window.TecBoardMockApi.fetchMetrics()
            .then(function (data) {
                updateStats(data);
                renderChart(data);
                if (status) {
                    var updated = new Date().toLocaleTimeString("pt-BR");
                    status.textContent = "Atualizado às " + updated;
                }
            })
            .catch(function () {
                if (status) status.textContent = "Não foi possível carregar as métricas.";
            });
    }

    document.addEventListener("DOMContentLoaded", function () {
        var refreshBtn = document.getElementById("metrics-refresh");
        if (refreshBtn) refreshBtn.addEventListener("click", load);
        load();
        // Auto-refresh every 15 seconds so the chart feels live.
        setInterval(load, 15000);
    });
})();
