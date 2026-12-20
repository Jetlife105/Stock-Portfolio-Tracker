
let stocks = JSON.parse(localStorage.getItem("stocks") || "[]");

let allocationChart = null;
let activeSuggestion = -1;
let matchingStocks = [];

const form = document.getElementById("stockForm");
const stockList = document.getElementById("stockList");
const tickerInput = document.getElementById("ticker");
const stockSuggestions = document.getElementById("stockSuggestions");
const selectedCompany = document.getElementById("selectedCompany");

// Built-in directory of 50 popular stocks and ETFs
const stockDirectory = [
    { ticker: "AAPL", name: "Apple Inc." },
    { ticker: "MSFT", name: "Microsoft Corporation" },
    { ticker: "NVDA", name: "NVIDIA Corporation" },
    { ticker: "AMZN", name: "Amazon.com Inc." },
    { ticker: "GOOGL", name: "Alphabet Inc." },
    { ticker: "GOOG", name: "Alphabet Inc. Class C" },
    { ticker: "META", name: "Meta Platforms Inc." },
    { ticker: "TSLA", name: "Tesla Inc." },
    { ticker: "AMD", name: "Advanced Micro Devices" },
    { ticker: "INTC", name: "Intel Corporation" },
    { ticker: "AVGO", name: "Broadcom Inc." },
    { ticker: "MU", name: "Micron Technology" },
    { ticker: "QCOM", name: "Qualcomm Inc." },
    { ticker: "ARM", name: "Arm Holdings" },
    { ticker: "TSM", name: "Taiwan Semiconductor" },
    { ticker: "ASML", name: "ASML Holding" },
    { ticker: "PLTR", name: "Palantir Technologies" },
    { ticker: "ORCL", name: "Oracle Corporation" },
    { ticker: "CRM", name: "Salesforce Inc." },
    { ticker: "ADBE", name: "Adobe Inc." },
    { ticker: "NFLX", name: "Netflix Inc." },
    { ticker: "DIS", name: "Walt Disney Company" },
    { ticker: "SPOT", name: "Spotify Technology" },
    { ticker: "UBER", name: "Uber Technologies" },
    { ticker: "SHOP", name: "Shopify Inc." },
    { ticker: "COIN", name: "Coinbase Global" },
    { ticker: "HOOD", name: "Robinhood Markets" },
    { ticker: "SOFI", name: "SoFi Technologies" },
    { ticker: "JPM", name: "JPMorgan Chase" },
    { ticker: "BAC", name: "Bank of America" },
    { ticker: "GS", name: "Goldman Sachs" },
    { ticker: "V", name: "Visa Inc." },
    { ticker: "MA", name: "Mastercard Inc." },
    { ticker: "WMT", name: "Walmart Inc." },
    { ticker: "COST", name: "Costco Wholesale" },
    { ticker: "TGT", name: "Target Corporation" },
    { ticker: "KO", name: "Coca-Cola Company" },
    { ticker: "PEP", name: "PepsiCo Inc." },
    { ticker: "MCD", name: "McDonald's Corporation" },
    { ticker: "SBUX", name: "Starbucks Corporation" },
    { ticker: "NKE", name: "Nike Inc." },
    { ticker: "XOM", name: "Exxon Mobil Corporation" },
    { ticker: "CVX", name: "Chevron Corporation" },
    { ticker: "LLY", name: "Eli Lilly and Company" },
    { ticker: "JNJ", name: "Johnson & Johnson" },
    { ticker: "SPY", name: "SPDR S&P 500 ETF" },
    { ticker: "VOO", name: "Vanguard S&P 500 ETF" },
    { ticker: "QQQ", name: "Invesco QQQ Trust" },
    { ticker: "VTI", name: "Vanguard Total Stock Market ETF" },
    { ticker: "SCHD", name: "Schwab US Dividend Equity ETF" }
];

// Search by ticker or company name
function searchStocks(query) {
    const search = query.trim().toLowerCase();

    if (!search) {
        return [];
    }

    return stockDirectory
        .filter(stock =>
            stock.ticker.toLowerCase().includes(search) ||
            stock.name.toLowerCase().includes(search)
        )
        .sort((a, b) => {
            const rank = stock => {
                const ticker = stock.ticker.toLowerCase();
                if (ticker === search) return 0;
                if (ticker.startsWith(search)) return 1;
                if (stock.name.toLowerCase().startsWith(search)) return 2;
                return 3;
            };

            return rank(a) - rank(b) ||
                a.ticker.localeCompare(b.ticker);
        })
        .slice(0, 8);
}

// Hide stock suggestions
function hideSuggestions() {
    if (!stockSuggestions) return;

    stockSuggestions.hidden = true;
    tickerInput.setAttribute("aria-expanded", "false");
    tickerInput.removeAttribute("aria-activedescendant");
    activeSuggestion = -1;
}

// Select a stock from the dropdown
function selectStock(stock) {
    tickerInput.value = stock.ticker;

    if (selectedCompany) {
        selectedCompany.textContent = stock.name;
    }

    hideSuggestions();

    document.getElementById("shares").focus();
}

// Display matching stocks
function displaySuggestions() {
    if (!stockSuggestions) return;

    const query = tickerInput.value.trim();

    stockSuggestions.innerHTML = "";
    activeSuggestion = -1;

    tickerInput.removeAttribute("aria-activedescendant");

    if (selectedCompany) {
        selectedCompany.textContent = "";
    }

    if (!query) {
        hideSuggestions();
        return;
    }

    matchingStocks = searchStocks(query);

    if (matchingStocks.length === 0) {
        const message = document.createElement("div");

        message.className = "no-suggestions";
        message.textContent =
            "No matching stocks. You can enter a ticker manually.";

        stockSuggestions.appendChild(message);
    }

    matchingStocks.forEach((stock, index) => {
        const suggestion = document.createElement("button");

        suggestion.type = "button";
        suggestion.className = "stock-suggestion";
        suggestion.id = "stock-option-" + index;
        suggestion.tabIndex = -1;

        suggestion.setAttribute("role", "option");
        suggestion.setAttribute("aria-selected", "false");

        const ticker = document.createElement("span");
        ticker.className = "suggestion-ticker";
        ticker.textContent = stock.ticker;

        const name = document.createElement("span");
        name.className = "suggestion-name";
        name.textContent = stock.name;

        suggestion.append(ticker, name);

        suggestion.addEventListener("click", () => {
            selectStock(stock);
        });

        stockSuggestions.appendChild(suggestion);
    });

    stockSuggestions.hidden = false;
    tickerInput.setAttribute("aria-expanded", "true");
}

// Highlight a suggestion during keyboard navigation
function highlightSuggestion() {
    const suggestions = stockSuggestions.querySelectorAll(
        ".stock-suggestion"
    );

    suggestions.forEach((suggestion, index) => {
        const isActive = index === activeSuggestion;

        suggestion.classList.toggle("active", isActive);

        suggestion.setAttribute(
            "aria-selected",
            String(isActive)
        );

        if (isActive) {
            tickerInput.setAttribute(
                "aria-activedescendant",
                suggestion.id
            );

            if (suggestion.scrollIntoView) {
                suggestion.scrollIntoView({
                    block: "nearest"
                });
            }
        }
    });
}

// Initialize stock search events
if (tickerInput && stockSuggestions) {
    tickerInput.addEventListener("input", displaySuggestions);

    tickerInput.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            hideSuggestions();
            return;
        }

        if (event.key === "Tab") {
            hideSuggestions();
            return;
        }

        if (stockSuggestions.hidden ||
            matchingStocks.length === 0) {
            return;
        }

        if (event.key === "ArrowDown") {
            event.preventDefault();

            activeSuggestion =
                (activeSuggestion + 1) % matchingStocks.length;

            highlightSuggestion();
        }

        if (event.key === "ArrowUp") {
            event.preventDefault();

            activeSuggestion = activeSuggestion <= 0
                ? matchingStocks.length - 1
                : activeSuggestion - 1;

            highlightSuggestion();
        }

        if (event.key === "Enter" && activeSuggestion >= 0) {
            event.preventDefault();

            selectStock(matchingStocks[activeSuggestion]);
        }
    });

    document.addEventListener("click", event => {
        if (!event.target.closest(".stock-search-container")) {
            hideSuggestions();
        }
    });
}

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

    if (allocationChart) {
        allocationChart.destroy();
        allocationChart = null;
    }

    if (totalValue <= 0) {
        canvas.style.display = "none";
        emptyMessage.style.display = "block";

        emptyMessage.textContent =
            "Add stocks with a positive market value to view your portfolio allocation.";

        return;
    }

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

        const stockReturn = calculateReturn(
            profit, investment
        );

        totalInvestment += investment;
        totalValue += value;

        const row = document.createElement("tr");

        const profitClass =
            profit >= 0 ? "positive" : "negative";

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

    updateAllocationChart();
}

// Add a new stock
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const ticker = tickerInput.value.trim().toUpperCase();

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

    // Require a ticker rather than a full company name
    if (/\s/.test(ticker)) {
        alert("Please select a company or enter its ticker symbol.");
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
    hideSuggestions();

    if (selectedCompany) {
        selectedCompany.textContent = "";
    }
});

// Update an existing stock's current price
function updateStockPrice(index) {
    const stock = stocks[index];

    const input = prompt(
        "Enter the new current price for " + stock.ticker,
        stock.currentPrice
    );

    if (input === null) {
        return;
    }

    const newPrice = Number(input);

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
