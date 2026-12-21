
// ==========================================
// HISTORICAL PORTFOLIO PERFORMANCE
// ==========================================

let portfolioHistory = JSON.parse(
    localStorage.getItem("portfolioHistory") || "[]"
);

let performanceChart = null;

// Calculate current portfolio market value

function getPortfolioValue() {
    return stocks.reduce((total, stock) => {
        return total + stock.shares * stock.currentPrice;
    }, 0);
}

// Save historical data to LocalStorage

function savePortfolioHistory() {
    localStorage.setItem(
        "portfolioHistory",
        JSON.stringify(portfolioHistory)
    );
}

// Record a portfolio snapshot

function recordPortfolioSnapshot() {
    const currentValue = Number(
        getPortfolioValue().toFixed(2)
    );

    const lastSnapshot =
        portfolioHistory[portfolioHistory.length - 1];

    // Avoid recording an empty initial portfolio
    if (portfolioHistory.length === 0 && stocks.length === 0) {
        return;
    }

    // Avoid duplicate consecutive values
    if (lastSnapshot && lastSnapshot.value === currentValue) {
        return;
    }

    portfolioHistory.push({
        timestamp: new Date().toISOString(),
        value: currentValue
    });

    savePortfolioHistory();
}

// Format historical snapshot timestamps

function formatHistoryDate(timestamp) {
    return new Date(timestamp).toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit"
    });
}

// Update historical summary cards

function updateHistorySummary() {
    const startingValue = portfolioHistory.length > 0
        ? portfolioHistory[0].value
        : 0;

    const latestValue = portfolioHistory.length > 0
        ? portfolioHistory[portfolioHistory.length - 1].value
        : 0;

    const change = latestValue - startingValue;

    const percentageChange = startingValue > 0
        ? (change / startingValue) * 100
        : null;

    document.getElementById("historyStart").textContent =
        formatCurrency(startingValue);

    document.getElementById("historyCurrent").textContent =
        formatCurrency(latestValue);

    const changeElement =
        document.getElementById("historyChange");

    changeElement.textContent =
        (change > 0 ? "+" : "") + formatCurrency(change);

    changeElement.className =
        change >= 0 ? "positive" : "negative";

    const returnElement =
        document.getElementById("historyReturn");

    returnElement.textContent = percentageChange === null
        ? "N/A"
        : (percentageChange > 0 ? "+" : "") +
            percentageChange.toFixed(2) + "%";

    returnElement.className = percentageChange === null
        ? ""
        : percentageChange >= 0
            ? "positive"
            : "negative";

    document.getElementById("historyCount").textContent =
        portfolioHistory.length;

    document.getElementById("clearHistory").disabled =
        portfolioHistory.length === 0;
}

// Update historical performance chart

function updatePerformanceChart() {
    const canvas =
        document.getElementById("performanceChart");

    const container =
        document.getElementById("performanceChartContainer");

    const emptyMessage =
        document.getElementById("performanceEmpty");

    if (!canvas || !container || !emptyMessage) {
        return;
    }

    updateHistorySummary();

    // Destroy previous chart before rendering a new one
    if (performanceChart) {
        performanceChart.destroy();
        performanceChart = null;
    }

    // Empty history
    if (portfolioHistory.length === 0) {
        container.hidden = true;
        emptyMessage.hidden = false;

        emptyMessage.textContent =
            "Add stocks and update their prices to begin " +
            "tracking your portfolio performance.";

        return;
    }

    // Require at least two snapshots for a trend
    if (portfolioHistory.length < 2) {
        container.hidden = true;
        emptyMessage.hidden = false;

        emptyMessage.textContent =
            "Your first portfolio snapshot has been recorded. " +
            "Update a stock price or change your holdings " +
            "to view your performance chart.";

        return;
    }

    // Handle unavailable Chart.js library
    if (typeof Chart === "undefined") {
        container.hidden = true;
        emptyMessage.hidden = false;

        emptyMessage.textContent =
            "Historical data has been saved, but the " +
            "chart library is currently unavailable.";

        return;
    }

    container.hidden = false;
    emptyMessage.hidden = true;

    const labels = portfolioHistory.map(snapshot =>
        formatHistoryDate(snapshot.timestamp)
    );

    const values = portfolioHistory.map(snapshot =>
        snapshot.value
    );

    const startingValue = values[0];
    const latestValue = values[values.length - 1];

    const chartColor = latestValue >= startingValue
        ? "#22c55e"
        : "#ef4444";

    const fillColor = latestValue >= startingValue
        ? "rgba(34, 197, 94, 0.12)"
        : "rgba(239, 68, 68, 0.12)";

    performanceChart = new Chart(canvas, {
        type: "line",

        data: {
            labels: labels,

            datasets: [{
                label: "Portfolio Value",
                data: values,
                borderColor: chartColor,
                backgroundColor: fillColor,
                borderWidth: 3,
                pointRadius: 4,
                pointHoverRadius: 7,
                pointBackgroundColor: chartColor,
                pointBorderColor: "#0f172a",
                pointBorderWidth: 2,
                tension: 0.3,
                fill: true
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            interaction: {
                mode: "index",
                intersect: false
            },

            plugins: {
                legend: {
                    display: false
                },

                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return "Portfolio Value: " +
                                formatCurrency(context.raw);
                        }
                    }
                }
            },

            scales: {
                x: {
                    ticks: {
                        color: "#94a3b8",
                        maxTicksLimit: 8,
                        maxRotation: 45
                    },

                    grid: {
                        color: "#1e293b"
                    }
                },

                y: {
                    beginAtZero: false,

                    ticks: {
                        color: "#94a3b8",

                        callback: function(value) {
                            return formatCurrency(value);
                        }
                    },

                    grid: {
                        color: "#334155"
                    }
                }
            }
        }
    });
}

// Clear historical performance data

function clearPortfolioHistory() {
    const confirmed = confirm(
        "Are you sure you want to clear your portfolio history? " +
        "Your current stock holdings will not be deleted."
    );

    if (!confirmed) {
        return;
    }

    portfolioHistory = [];

    savePortfolioHistory();
    updatePerformanceChart();
}

// Connect Clear History button

const clearHistoryButton =
    document.getElementById("clearHistory");

if (clearHistoryButton) {
    clearHistoryButton.addEventListener(
        "click",
        clearPortfolioHistory
    );
}

// Extend existing stock saving functionality

const originalSaveStocks = saveStocks;

saveStocks = function() {
    originalSaveStocks();

    recordPortfolioSnapshot();
    updatePerformanceChart();
};

// Initialize historical performance

recordPortfolioSnapshot();
updatePerformanceChart();
