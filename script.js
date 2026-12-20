
let stocks = JSON.parse(localStorage.getItem("stocks") || "[]");

let allocationChart = null;

const form = document.getElementById("stockForm");
const stockList = document.getElementById("stockList");

// Save portfolio to local storage
function saveStocks() {
    localStorage.setItem("stocks", JSON.stringify(stocks));
}

// Format currency
function formatCurrency(amount) {
    return amount.toLocaleString("en-US", {
        style: "currency",
        currency: "USD"
    });
}

// Calculate percentage return
function calculateReturn(profit, investment) {
    return investment > 0
        ? (profit / investment) * 100
        : null;
}

// Create a table cell
function createCell(value, className = "") {
    const cell = document.createElement("td");
    cell.textContent = value;
    cell.className = className;
    return cell;
}

// Calculate portfolio allocation by stock
function calculateAllocation() {
    const allocation = new Map();

    stocks.forEach(stock => {
        const marketValue = stock.shares * stock.currentPrice;

        if (marketValue > 0) {
            allocation.set(
                stock.ticker,
                (allocation.get(stock.ticker) || 0) + marketValue
            );
        }
    });

    return Array.from(allocation, ([ticker, value]) => ({
        ticker,
        value
    }));
}

// Display portfolio allocation chart
function updateAllocationChart() {
    const canvas = document.getElementById("allocationChart");
    const emptyMessage = document.getElementById("allocationEmpty");

    if (!canvas || !emptyMessage) {
        return;
    }

    const allocation = calculateAllocation();

    const labels = allocation.map(stock => stock.ticker);
    const values = allocation.map(stock => stock.value);

    const totalValue = values.reduce(
        (sum, value) => sum + value, 0
    );

    // Remove previous chart before updating
    if (allocationChart) {
        allocationChart.destroy();
        allocationChart = null;
    }

    // Handle an empty portfolio
    if (totalValue <= 0) {
        canvas.style.display = "none";
        emptyMessage.style.display = "block";
        emptyMessage.textContent =
            "Add stocks with a positive market value to view your portfolio allocation.";
        return;
    }

    // Handle unavailable Chart.js library
    // Also prevents errors during automated testing
    if (typeof Chart === "undefined") {
        canvas.style.display = "none";
        emptyMessage.style.display = "block";
        emptyMessage.textContent =
            "Portfolio chart is currently unavailable.";
        return;
    }

    canvas.style.display = "block";
    emptyMessage.style.display = "none";

    const colors = [
        "#38bdf8",
        "#22c55e",
        "#a78bfa",
        "#f59e0b",
        "#ef4444",
        "#ec4899",
        "#14b8a6",
        "#6366f1",
        "#f97316",
        "#84cc16"
    ];

    allocationChart = new Chart(canvas, {
        type: "doughnut",

        data: {
            labels: labels,
            datasets: [{
                data: values,
                backgroundColor: labels.map(
                    (_, index) => colors[index % colors.length]
                ),
                borderColor: "#1e293b",
                borderWidth: 3,
                hoverOffset: 8
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: "65%",

            plugins: {
                legend: {
                    position: "bottom",

                    labels: {
                        color: "#f8fafc",
                        padding: 20,
                        font: {
                            size: 13
                        }
                    }
                },

                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const value = context.raw;

                            const percentage =
                                ((value / totalValue) * 100)
                                    .toFixed(2);

                            return context.label + ": " +
                                formatCurrency(value) +
                                " (" + percentage + "%)";
                        }
                    }
                }
            }
        }
    });
}

// Display portfolio holdings
function displayStocks() {
    stockList.innerHTML = "";

    let totalInvestment = 0;
    let totalValue = 0;

    stocks.forEach((stock, index) => {
        const investment = stock.shares * stock.purchasePrice;
        const value = stock.shares * stock.currentPrice;
        const profit = value - investment;
        const stockReturn = calculateReturn(profit, investment);

        totalInvestment += investment;
        totalValue += value;

        const row = document.createElement("tr");
        const profitClass = profit >= 0 ? "positive" : "negative";

        row.appendChild(createCell(stock.ticker));
        row.appendChild(createCell(stock.shares));

        row.appendChild(createCell(
            formatCurrency(stock.purchasePrice)
        ));

        row.appendChild(createCell(
            formatCurrency(stock.currentPrice)
        ));

        row.appendChild(createCell(
            formatCurrency(value)
        ));

        row.appendChild(createCell(
            formatCurrency(profit), profitClass
        ));

        row.appendChild(createCell(
            stockReturn === null
                ? "N/A"
                : stockReturn.toFixed(2) + "%",
            stockReturn === null ? "" : profitClass
        ));

        const actionCell = document.createElement("td");
        actionCell.className = "action-buttons";

        // Update price button
        const updateButton = document.createElement("button");
        updateButton.textContent = "Update Price";
        updateButton.className = "edit-btn";

        updateButton.addEventListener("click", () => {
            updateStockPrice(index);
        });

        // Remove stock button
        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.className = "remove-btn";

        removeButton.addEventListener("click", () => {
            removeStock(index);
        });

        actionCell.append(updateButton, removeButton);
        row.appendChild(actionCell);
        stockList.appendChild(row);
    });

    // Calculate portfolio totals
    const totalProfit = totalValue - totalInvestment;

    const portfolioReturn = calculateReturn(
        totalProfit, totalInvestment
    );

    document.getElementById("investment").textContent =
        totalInvestment.toFixed(2);

    document.getElementById("value").textContent =
        totalValue.toFixed(2);

    const profitElement = document.getElementById("profit");

    profitElement.textContent = totalProfit.toFixed(2);

    profitElement.className =
        totalProfit >= 0 ? "positive" : "negative";

    const returnElement = document.getElementById("return");

    returnElement.textContent = portfolioReturn === null
        ? "N/A"
        : portfolioReturn.toFixed(2) + "%";

    returnElement.className = portfolioReturn === null
        ? ""
        : portfolioReturn >= 0 ? "positive" : "negative";

    document.getElementById("holdings").textContent =
        stocks.length;

    // Display empty portfolio message
    if (stocks.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 8;
        cell.textContent = "No stocks added yet.";
        cell.className = "empty-message";

        row.appendChild(cell);
        stockList.appendChild(row);
    }

    // Refresh portfolio allocation chart
    updateAllocationChart();
}

// Add a new stock
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const ticker = document.getElementById("ticker")
        .value.trim().toUpperCase();

    const shares = Number(
        document.getElementById("shares").value
    );

    const purchasePrice = Number(
        document.getElementById("purchasePrice").value
    );

    const currentPrice = Number(
        document.getElementById("currentPrice").value
    );

    // Validate user input
    if (!ticker ||
        !Number.isFinite(shares) || shares <= 0 ||
        !Number.isFinite(purchasePrice) || purchasePrice < 0 ||
        !Number.isFinite(currentPrice) || currentPrice < 0) {

        alert("Please enter valid stock information.");
        return;
    }

    stocks.push({
        ticker,
        shares,
        purchasePrice,
        currentPrice
    });

    saveStocks();
    displayStocks();
    form.reset();
});

// Update an existing stock's current price
function updateStockPrice(index) {
    const stock = stocks[index];

    const input = prompt(
        "Enter the new current price for " + stock.ticker,
        stock.currentPrice
    );

    // Handle cancellation
    if (input === null) {
        return;
    }

    const newPrice = Number(input);

    // Validate the updated price
    if (input.trim() === "" ||
        !Number.isFinite(newPrice) ||
        newPrice < 0) {

        alert("Please enter a valid stock price.");
        return;
    }

    stock.currentPrice = newPrice;

    saveStocks();
    displayStocks();
}

// Remove a stock from the portfolio
function removeStock(index) {
    stocks.splice(index, 1);
    saveStocks();
    displayStocks();
}

// Load portfolio when the page opens
displayStocks();
