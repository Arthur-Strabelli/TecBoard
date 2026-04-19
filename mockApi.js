// Mock API that simulates fetching recent application performance metrics.
// Returns a Promise that resolves with time-series data for CPU usage (%),
// memory consumption (%) and response time (ms) over the last 12 samples.

(function (global) {
    function randomBetween(min, max) {
        return Math.random() * (max - min) + min;
    }

    function buildSample() {
        var now = new Date();
        var labels = [];
        var cpu = [];
        var memory = [];
        var responseTime = [];

        for (var i = 11; i >= 0; i--) {
            var t = new Date(now.getTime() - i * 5000);
            var hh = String(t.getHours()).padStart(2, "0");
            var mm = String(t.getMinutes()).padStart(2, "0");
            var ss = String(t.getSeconds()).padStart(2, "0");
            labels.push(hh + ":" + mm + ":" + ss);
            cpu.push(Math.round(randomBetween(15, 85)));
            memory.push(Math.round(randomBetween(30, 75)));
            responseTime.push(Math.round(randomBetween(80, 320)));
        }

        return { labels: labels, cpu: cpu, memory: memory, responseTime: responseTime };
    }

    global.TecBoardMockApi = {
        // Simulates a network request to /api/metrics with ~400ms latency.
        fetchMetrics: function () {
            return new Promise(function (resolve) {
                setTimeout(function () {
                    resolve(buildSample());
                }, 400);
            });
        }
    };
})(window);
