
// ==========================================
// STOCK PORTFOLIO TRACKER
// ==========================================

let stocks = JSON.parse(
    localStorage.getItem("stocks") || "[]"
);

let portfolioHistory = JSON.parse(
    localStorage.getItem("portfolioHistory") || "[]"
);

let allocationChart = null;
let performanceChart = null;
let activeSuggestion = -1;
let matchingStocks = [];

const form = document.getElementById("stockForm");
const stockList = document.getElementById("stockList");
const tickerInput = document.getElementById("ticker");
const stockSuggestions = document.getElementById("stockSuggestions");
const selectedCompany = document.getElementById("selectedCompany");

// ==========================================
// STOCK DIRECTORY
// ==========================================

const stockDirectory = [
    ["AAPL", "Apple Inc.", "Technology", "Consumer Electronics", "NASDAQ", "Apple designs consumer electronics, software, and digital services, including the iPhone, Mac, and iPad."],

    ["MSFT", "Microsoft Corporation", "Technology", "Software", "NASDAQ", "Microsoft develops enterprise software, cloud computing services, productivity applications, and artificial intelligence solutions."],

    ["NVDA", "NVIDIA Corporation", "Technology", "Semiconductors", "NASDAQ", "NVIDIA develops graphics processors, accelerated computing platforms, and artificial intelligence technologies."],

    ["AMZN", "Amazon.com Inc.", "Consumer Discretionary", "E-Commerce", "NASDAQ", "Amazon operates online retail, cloud computing, digital entertainment, and logistics services."],

    ["GOOGL", "Alphabet Inc.", "Communication Services", "Internet Services", "NASDAQ", "Alphabet operates Google Search, YouTube, cloud computing services, and artificial intelligence technologies."],

    ["GOOG", "Alphabet Inc. Class C", "Communication Services", "Internet Services", "NASDAQ", "Alphabet develops internet services, digital advertising, cloud computing, and artificial intelligence technologies."],

    ["META", "Meta Platforms Inc.", "Communication Services", "Social Media", "NASDAQ", "Meta operates Facebook, Instagram, WhatsApp, and develops virtual reality and artificial intelligence technologies."],

    ["TSLA", "Tesla Inc.", "Consumer Discretionary", "Automotive", "NASDAQ", "Tesla develops electric vehicles, battery storage systems, solar energy products, and related technologies."],

    ["AMD", "Advanced Micro Devices", "Technology", "Semiconductors", "NASDAQ", "AMD designs processors, graphics cards, and high-performance computing technologies."],

    ["INTC", "Intel Corporation", "Technology", "Semiconductors", "NASDAQ", "Intel develops processors, semiconductor products, and computing technologies."],

    ["AVGO", "Broadcom Inc.", "Technology", "Semiconductors", "NASDAQ", "Broadcom develops semiconductor products and enterprise infrastructure software."],

    ["MU", "Micron Technology", "Technology", "Memory Semiconductors", "NASDAQ", "Micron manufactures memory and storage products for computers, data centers, and electronic devices."],

    ["QCOM", "Qualcomm Inc.", "Technology", "Semiconductors", "NASDAQ", "Qualcomm develops wireless communication technologies and semiconductor products."],

    ["ARM", "Arm Holdings", "Technology", "Semiconductor Design", "NASDAQ", "Arm designs and licenses processor architectures used in mobile devices and computing systems."],

    ["TSM", "Taiwan Semiconductor", "Technology", "Semiconductor Manufacturing", "NYSE", "Taiwan Semiconductor manufactures advanced semiconductor chips for technology companies."],

    ["ASML", "ASML Holding", "Technology", "Semiconductor Equipment", "NASDAQ", "ASML develops lithography equipment used in advanced semiconductor manufacturing."],

    ["PLTR", "Palantir Technologies", "Technology", "Data Analytics Software", "NASDAQ", "Palantir develops data analytics and artificial intelligence software for government and commercial organizations."],

    ["ORCL", "Oracle Corporation", "Technology", "Enterprise Software", "NYSE", "Oracle provides database software, enterprise applications, and cloud infrastructure services."],

    ["CRM", "Salesforce Inc.", "Technology", "Enterprise Software", "NYSE", "Salesforce provides cloud-based customer relationship management and enterprise software."],

    ["ADBE", "Adobe Inc.", "Technology", "Application Software", "NASDAQ", "Adobe develops creative, document management, and digital marketing software."],

    ["NFLX", "Netflix Inc.", "Communication Services", "Entertainment", "NASDAQ", "Netflix provides subscription-based streaming entertainment and original content."],

    ["DIS", "Walt Disney Company", "Communication Services", "Entertainment", "NYSE", "Disney operates entertainment studios, streaming services, television networks, and theme parks."],

    ["SPOT", "Spotify Technology", "Communication Services", "Audio Streaming", "NYSE", "Spotify operates a digital audio streaming platform offering music and podcasts."],

    ["UBER", "Uber Technologies", "Industrials", "Transportation Services", "NYSE", "Uber operates technology platforms for ride sharing, food delivery, and transportation services."],

    ["SHOP", "Shopify Inc.", "Technology", "E-Commerce Software", "NASDAQ", "Shopify provides software and infrastructure for businesses to operate online and retail stores."],

    ["COIN", "Coinbase Global", "Financials", "Digital Asset Services", "NASDAQ", "Coinbase provides cryptocurrency trading, custody, and digital asset services."],

    ["HOOD", "Robinhood Markets", "Financials", "Brokerage Services", "NASDAQ", "Robinhood provides digital brokerage and financial services for individual investors."],

    ["SOFI", "SoFi Technologies", "Financials", "Financial Technology", "NASDAQ", "SoFi provides digital banking, lending, investment, and financial technology services."],

    ["JPM", "JPMorgan Chase", "Financials", "Banking", "NYSE", "JPMorgan Chase provides consumer banking, commercial banking, investment banking, and asset management."],

    ["BAC", "Bank of America", "Financials", "Banking", "NYSE", "Bank of America provides banking, lending, investment, and wealth management services."],

    ["GS", "Goldman Sachs", "Financials", "Investment Banking", "NYSE", "Goldman Sachs provides investment banking, asset management, and financial services."],

    ["V", "Visa Inc.", "Financials", "Payment Processing", "NYSE", "Visa operates a global electronic payment processing network."],

    ["MA", "Mastercard Inc.", "Financials", "Payment Processing", "NYSE", "Mastercard provides global payment processing and financial technology services."],

    ["WMT", "Walmart Inc.", "Consumer Staples", "Retail", "NASDAQ", "Walmart operates retail stores, grocery businesses, and e-commerce services."],

    ["COST", "Costco Wholesale", "Consumer Staples", "Wholesale Retail", "NASDAQ", "Costco operates membership-based warehouse retail stores."],

    ["TGT", "Target Corporation", "Consumer Staples", "Retail", "NYSE", "Target operates retail stores and online shopping services."],

    ["KO", "Coca-Cola Company", "Consumer Staples", "Beverages", "NYSE", "Coca-Cola develops, markets, and distributes beverage products worldwide."],

    ["PEP", "PepsiCo Inc.", "Consumer Staples", "Food and Beverages", "NASDAQ", "PepsiCo produces and distributes beverages, snacks, and food products."],

    ["MCD", "McDonald's Corporation", "Consumer Discretionary", "Restaurants", "NYSE", "McDonald's operates and franchises quick-service restaurants worldwide."],

    ["SBUX", "Starbucks Corporation", "Consumer Discretionary", "Restaurants", "NASDAQ", "Starbucks operates coffee shops and sells coffee, beverages, and food products."],

    ["NKE", "Nike Inc.", "Consumer Discretionary", "Apparel and Footwear", "NYSE", "Nike designs and markets athletic footwear, apparel, and sports equipment."],

    ["XOM", "Exxon Mobil Corporation", "Energy", "Oil and Gas", "NYSE", "Exxon Mobil operates oil and natural gas exploration, production, refining, and chemical businesses."],

    ["CVX", "Chevron Corporation", "Energy", "Oil and Gas", "NYSE", "Chevron develops and produces oil, natural gas, and other energy products."],

    ["LLY", "Eli Lilly and Company", "Healthcare", "Pharmaceuticals", "NYSE", "Eli Lilly develops pharmaceutical products for a variety of medical conditions."],

    ["JNJ", "Johnson & Johnson", "Healthcare", "Pharmaceuticals and Medical Devices", "NYSE", "Johnson & Johnson develops pharmaceutical products and medical technologies."],

    ["SPY", "SPDR S&P 500 ETF", "Diversified", "Large-Cap Equity ETF", "NYSE Arca", "SPY seeks to track the performance of the S&P 500 Index."],

    ["VOO", "Vanguard S&P 500 ETF", "Diversified", "Large-Cap Equity ETF", "NYSE Arca", "VOO seeks to track the performance of the S&P 500 Index."],

    ["QQQ", "Invesco QQQ Trust", "Diversified", "NASDAQ-100 ETF", "NASDAQ", "QQQ seeks to track the performance of the Nasdaq-100 Index."],

    ["VTI", "Vanguard Total Stock Market ETF", "Diversified", "Total Market ETF", "NYSE Arca", "VTI provides broad exposure to the United States equity market."],

    ["SCHD", "Schwab US Dividend Equity ETF", "Diversified", "Dividend Equity ETF", "NYSE Arca", "SCHD provides exposure to a portfolio of dividend-paying United States companies."]

].map(([ticker, name, sector, industry, exchange, description]) => ({
    ticker,
    name,
    sector,
    industry,
    exchange,
    description,
    type: ["SPY", "VOO", "QQQ", "VTI", "SCHD"].includes(ticker)
        ? "ETF"
        : ["TSM", "ASML"].includes(ticker)
            ? "International Equity"
            : "Stock"
}));

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

function formatCurrency(amount) {
    return amount.toLocaleString("en-US", {
        style: "currency",
        currency: "USD"
    });
}

function calculateReturn(profit, investment) {
    return investment > 0
        ? (profit / investment) * 100
        : null;
}

function createCell(value, className = "") {
    const cell = document.createElement("td");

    cell.textContent = value;
    cell.className = className;

    return cell;
}

function saveStocks() {
    localStorage.setItem(
        "stocks",
        JSON.stringify(stocks)
    );

    recordPortfolioSnapshot();
    updatePerformanceChart();
}

// ==========================================
// COMPANY INFORMATION
// ==========================================

function setCompanyText(id, value) {
    const element = document.getElementById(id);

    if (element) {
        element.textContent = value;
    }
}

function displayCompanyInfo(ticker) {
    const companyInfo =
        document.getElementById("companyInfo");

    const companyEmpty =
        document.getElementById("companyEmpty");

    if (!companyInfo || !companyEmpty) {
        return;
    }

    const symbol = ticker.trim().toUpperCase();

    const company = stockDirectory.find(
        stock => stock.ticker === symbol
    );

    if (!company) {
        companyInfo.hidden = true;
        companyEmpty.hidden = false;

        companyEmpty.textContent = symbol
            ? "Company information is unavailable for " + symbol + "."
            : "Select a stock from the search dropdown to view its company information.";

        return;
    }

    setCompanyText("companyLogo", company.ticker);
    setCompanyText("companyTicker", company.ticker);
    setCompanyText("companyName", company.name);
    setCompanyText("companySector", company.sector);
    setCompanyText("companyIndustry", company.industry);
    setCompanyText("companyExchange", company.exchange);
    setCompanyText("companyType", company.type);
    setCompanyText("companyAbout", company.description);

    companyEmpty.hidden = true;
    companyInfo.hidden = false;
}

// ==========================================
// STOCK SEARCH
// ==========================================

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

                if (
                    stock.name.toLowerCase().startsWith(search)
                ) return 2;

                return 3;
            };

            return rank(a) - rank(b) ||
                a.ticker.localeCompare(b.ticker);
        })
        .slice(0, 8);
}

function hideSuggestions() {
    if (!stockSuggestions) {
        return;
    }

    stockSuggestions.hidden = true;

    tickerInput.setAttribute("aria-expanded", "false");

    tickerInput.removeAttribute("aria-activedescendant");

    activeSuggestion = -1;
}

function selectStock(stock) {
    tickerInput.value = stock.ticker;

    if (selectedCompany) {
        selectedCompany.textContent = stock.name;
    }

    displayCompanyInfo(stock.ticker);

    hideSuggestions();

    document.getElementById("shares").focus();
}

function displaySuggestions() {
    if (!stockSuggestions) {
        return;
    }

    const query = tickerInput.value.trim();

    stockSuggestions.innerHTML = "";

    activeSuggestion = -1;

    tickerInput.removeAttribute("aria-activedescendant");

    if (selectedCompany) {
        selectedCompany.textContent = "";
    }

    if (!query) {
        displayCompanyInfo("");
        hideSuggestions();
        return;
    }

    const exactMatch = stockDirectory.find(
        stock => stock.ticker === query.toUpperCase()
    );

    if (exactMatch) {
        displayCompanyInfo(exactMatch.ticker);

        if (selectedCompany) {
            selectedCompany.textContent = exactMatch.name;
        }
    } else {
        displayCompanyInfo("");
    }

    matchingStocks = searchStocks(query);

    if (matchingStocks.length === 0) {
        const message = document.createElement("div");

        message.className = "no-suggestions";

        message.textContent =
            "No matching stocks. You can enter a ticker manually.";

        stockSuggestions.appendChild(message);

        displayCompanyInfo(query);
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

if (tickerInput && stockSuggestions) {

    tickerInput.addEventListener(
        "input",
        displaySuggestions
    );

    tickerInput.addEventListener("keydown", event => {

        if (event.key === "Escape" || event.key === "Tab") {
            hideSuggestions();
            return;
        }

        if (
            stockSuggestions.hidden ||
            matchingStocks.length === 0
        ) {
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

        if (
            event.key === "Enter" &&
            activeSuggestion >= 0
        ) {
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

// ==========================================
// PORTFOLIO ALLOCATION CHART
// ==========================================

function calculateAllocation() {
    const allocation = new Map();

    stocks.forEach(stock => {
        const marketValue =
            stock.shares * stock.currentPrice;

        if (marketValue > 0) {
            allocation.set(
                stock.ticker,
                (allocation.get(stock.ticker) || 0) + marketValue
            );
        }
    });

    return Array.from(
        allocation,
        ([ticker, value]) => ({
            ticker,
            value
        })
    );
}

function updateAllocationChart() {
    const canvas =
        document.getElementById("allocationChart");

    const emptyMessage =
        document.getElementById("allocationEmpty");

    if (!canvas || !emptyMessage) {
        return;
    }

    const allocation = calculateAllocation();

    const labels = allocation.map(stock => stock.ticker);

    const values = allocation.map(stock => stock.value);

    const totalValue = values.reduce(
        (sum, value) => sum + value,
        0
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

// ==========================================
// DISPLAY PORTFOLIO HOLDINGS
// ==========================================

function displayStocks() {
    stockList.innerHTML = "";

    let totalInvestment = 0;
    let totalValue = 0;

    stocks.forEach((stock, index) => {

        const investment =
            stock.shares * stock.purchasePrice;

        const value =
            stock.shares * stock.currentPrice;

        const profit = value - investment;

        const stockReturn =
            calculateReturn(profit, investment);

        totalInvestment += investment;
        totalValue += value;

        const row = document.createElement("tr");

        const profitClass =
            profit >= 0 ? "positive" : "negative";

        row.appendChild(createCell(stock.ticker));

        row.appendChild(createCell(stock.shares));

        row.appendChild(
            createCell(formatCurrency(stock.purchasePrice))
        );

        row.appendChild(
            createCell(formatCurrency(stock.currentPrice))
        );

        row.appendChild(
            createCell(formatCurrency(value))
        );

        row.appendChild(
            createCell(formatCurrency(profit), profitClass)
        );

        row.appendChild(
            createCell(
                stockReturn === null
                    ? "N/A"
                    : stockReturn.toFixed(2) + "%",

                stockReturn === null
                    ? ""
                    : profitClass
            )
        );

        const actionCell = document.createElement("td");

        actionCell.className = "action-buttons";

        // Company information button

        const infoButton =
            document.createElement("button");

        infoButton.textContent = "Info";
        infoButton.className = "edit-btn";
        infoButton.type = "button";

        infoButton.addEventListener("click", () => {

            displayCompanyInfo(stock.ticker);

            const section =
                document.querySelector(".company-section");

            if (section && section.scrollIntoView) {
                section.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });

        // Update price button

        const updateButton =
            document.createElement("button");

        updateButton.textContent = "Update Price";
        updateButton.className = "edit-btn";
        updateButton.type = "button";

        updateButton.addEventListener("click", () => {
            updateStockPrice(index);
        });

        // Remove stock button

        const removeButton =
            document.createElement("button");

        removeButton.textContent = "Remove";
        removeButton.className = "remove-btn";
        removeButton.type = "button";

        removeButton.addEventListener("click", () => {
            removeStock(index);
        });

        actionCell.append(
            infoButton,
            updateButton,
            removeButton
        );

        row.appendChild(actionCell);

        stockList.appendChild(row);
    });

    const totalProfit =
        totalValue - totalInvestment;

    const portfolioReturn =
        calculateReturn(totalProfit, totalInvestment);

    document.getElementById("investment").textContent =
        totalInvestment.toFixed(2);

    document.getElementById("value").textContent =
        totalValue.toFixed(2);

    const profitElement =
        document.getElementById("profit");

    profitElement.textContent =
        totalProfit.toFixed(2);

    profitElement.className =
        totalProfit >= 0 ? "positive" : "negative";

    const returnElement =
        document.getElementById("return");

    returnElement.textContent =
        portfolioReturn === null
            ? "N/A"
            : portfolioReturn.toFixed(2) + "%";

    returnElement.className =
        portfolioReturn === null
            ? ""
            : portfolioReturn >= 0
                ? "positive"
                : "negative";

    document.getElementById("holdings").textContent =
        stocks.length;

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

// ==========================================
// ADD STOCK
// ==========================================

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const ticker =
        tickerInput.value.trim().toUpperCase();

    const shares = Number(
        document.getElementById("shares").value
    );

    const purchasePrice = Number(
        document.getElementById("purchasePrice").value
    );

    const currentPrice = Number(
        document.getElementById("currentPrice").value
    );

    if (
        !ticker ||
        !Number.isFinite(shares) ||
        shares <= 0 ||
        !Number.isFinite(purchasePrice) ||
        purchasePrice < 0 ||
        !Number.isFinite(currentPrice) ||
        currentPrice < 0
    ) {
        alert("Please enter valid stock information.");
        return;
    }

    if (/\s/.test(ticker)) {
        alert(
            "Please select a company or enter its ticker symbol."
        );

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

    displayCompanyInfo(ticker);

    form.reset();

    hideSuggestions();

    if (selectedCompany) {
        selectedCompany.textContent = "";
    }
});

// ==========================================
// UPDATE STOCK PRICE
// ==========================================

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

    if (
        input.trim() === "" ||
        !Number.isFinite(newPrice) ||
        newPrice < 0
    ) {
        alert("Please enter a valid stock price.");
        return;
    }

    stock.currentPrice = newPrice;

    saveStocks();

    displayStocks();
}

// ==========================================
// REMOVE STOCK
// ==========================================

function removeStock(index) {

    stocks.splice(index, 1);

    saveStocks();

    displayStocks();
}

// ==========================================
// HISTORICAL PORTFOLIO PERFORMANCE
// ==========================================

function getPortfolioValue() {

    return stocks.reduce((total, stock) => {
        return total + stock.shares * stock.currentPrice;
    }, 0);
}

function savePortfolioHistory() {

    localStorage.setItem(
        "portfolioHistory",
        JSON.stringify(portfolioHistory)
    );
}

// Record portfolio snapshot

function recordPortfolioSnapshot() {

    const currentValue = Number(
        getPortfolioValue().toFixed(2)
    );

    const lastSnapshot =
        portfolioHistory[portfolioHistory.length - 1];

    if (
        portfolioHistory.length === 0 &&
        stocks.length === 0
    ) {
        return;
    }

    if (
        lastSnapshot &&
        lastSnapshot.value === currentValue
    ) {
        return;
    }

    portfolioHistory.push({
        timestamp: new Date().toISOString(),
        value: currentValue
    });

    savePortfolioHistory();
}

// Format historical timestamps

function formatHistoryDate(timestamp) {

    return new Date(timestamp).toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit"
    });
}

// ==========================================
// HISTORICAL SUMMARY CARDS
// ==========================================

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
        (change > 0 ? "+" : "") +
        formatCurrency(change);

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

// ==========================================
// HISTORICAL PERFORMANCE LINE CHART
// ==========================================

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

    if (performanceChart) {
        performanceChart.destroy();
        performanceChart = null;
    }

    if (portfolioHistory.length === 0) {

        container.hidden = true;
        emptyMessage.hidden = false;

        emptyMessage.textContent =
            "Add stocks and update their prices to begin " +
            "tracking your portfolio performance.";

        return;
    }

    if (portfolioHistory.length < 2) {

        container.hidden = true;
        emptyMessage.hidden = false;

        emptyMessage.textContent =
            "Your first portfolio snapshot has been recorded. " +
            "Update a stock price or change your holdings " +
            "to view your performance chart.";

        return;
    }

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

// ==========================================
// CLEAR PORTFOLIO HISTORY
// ==========================================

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

const clearHistoryButton =
    document.getElementById("clearHistory");

if (clearHistoryButton) {

    clearHistoryButton.addEventListener(
        "click",
        clearPortfolioHistory
    );
}

// ==========================================
// INITIALIZE APPLICATION
// ==========================================

displayStocks();

recordPortfolioSnapshot();

updatePerformanceChart();
