
/* @vitest-environment jsdom */

import { describe, it, expect, beforeEach, vi } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const html = readFileSync(resolve("index.html"), "utf8");
const script = readFileSync(resolve("script.js"), "utf8");

function loadApp() {
    document.open();
    document.write(html);
    document.close();

    new Function(script)();
}

function addStock(ticker, shares, purchasePrice, currentPrice) {
    document.getElementById("ticker").value = ticker;
    document.getElementById("shares").value = shares;
    document.getElementById("purchasePrice").value = purchasePrice;
    document.getElementById("currentPrice").value = currentPrice;

    document.getElementById("stockForm").dispatchEvent(
        new Event("submit", {
            bubbles: true,
            cancelable: true
        })
    );
}

function findHoldingButton(label) {
    return Array.from(
        document.querySelectorAll("#stockList button")
    ).find(button => button.textContent.trim() === label);
}

describe("Stock Portfolio Tracker", () => {

    beforeEach(() => {
        vi.restoreAllMocks();
        localStorage.clear();
        vi.spyOn(window, "alert").mockImplementation(() => {});
        loadApp();
    });

    it("displays an empty portfolio", () => {
        expect(document.getElementById("stockList").textContent)
            .toContain("No stocks added yet.");
    });

    it("adds a stock successfully", () => {
        addStock("AAPL", 10, 100, 120);

        expect(document.getElementById("stockList").textContent)
            .toContain("AAPL");
    });

    it("converts ticker symbols to uppercase", () => {
        addStock("aapl", 10, 100, 120);

        const stocks = JSON.parse(localStorage.getItem("stocks"));

        expect(stocks[0].ticker).toBe("AAPL");
    });

    it("calculates total investment correctly", () => {
        addStock("AAPL", 10, 100, 120);

        expect(document.getElementById("investment").textContent)
            .toBe("1000.00");
    });

    it("calculates current portfolio value correctly", () => {
        addStock("AAPL", 10, 100, 120);

        expect(document.getElementById("value").textContent)
            .toBe("1200.00");
    });

    it("calculates profit correctly", () => {
        addStock("AAPL", 10, 100, 120);

        expect(document.getElementById("profit").textContent)
            .toBe("200.00");
    });

    it("calculates percentage return correctly", () => {
        addStock("AAPL", 10, 100, 120);

        expect(document.getElementById("return").textContent)
            .toBe("20.00%");
    });

    it("calculates negative returns correctly", () => {
        addStock("NVDA", 10, 100, 80);

        expect(document.getElementById("profit").textContent)
            .toBe("-200.00");

        expect(document.getElementById("return").textContent)
            .toBe("-20.00%");
    });

    it("calculates totals for multiple stocks", () => {
        addStock("AAPL", 10, 100, 120);
        addStock("NVDA", 5, 200, 250);

        expect(document.getElementById("investment").textContent)
            .toBe("2000.00");

        expect(document.getElementById("value").textContent)
            .toBe("2450.00");
    });

    it("rejects negative shares", () => {
        addStock("AAPL", -5, 100, 120);

        expect(window.alert).toHaveBeenCalled();

        expect(document.getElementById("holdings").textContent)
            .toBe("0");
    });

    it("rejects negative stock prices", () => {
        addStock("AAPL", 10, -100, 120);

        expect(window.alert).toHaveBeenCalled();

        expect(document.getElementById("holdings").textContent)
            .toBe("0");
    });

    it("rejects empty ticker symbols", () => {
        addStock("", 10, 100, 120);

        expect(window.alert).toHaveBeenCalled();
    });

    it("updates a stock price", () => {
        addStock("AAPL", 10, 100, 120);

        const promptMock = vi.spyOn(window, "prompt")
            .mockReturnValue("150");

        const updateButton = findHoldingButton("Update Price");

        expect(updateButton).toBeDefined();

        updateButton.click();

        expect(promptMock).toHaveBeenCalled();

        expect(document.getElementById("value").textContent)
            .toBe("1500.00");

        const stocks = JSON.parse(localStorage.getItem("stocks"));

        expect(stocks[0].currentPrice).toBe(150);
    });

    it("removes a stock", () => {
        addStock("AAPL", 10, 100, 120);

        const removeButton = findHoldingButton("Remove");

        expect(removeButton).toBeDefined();

        removeButton.click();

        expect(document.getElementById("holdings").textContent)
            .toBe("0");
    });

    it("saves stocks to LocalStorage", () => {
        addStock("NVDA", 5, 100, 150);

        const stocks = JSON.parse(localStorage.getItem("stocks"));

        expect(stocks).toHaveLength(1);
        expect(stocks[0].ticker).toBe("NVDA");
        expect(stocks[0].shares).toBe(5);
    });

    it("restores saved stocks when the application reloads", () => {
        addStock("AAPL", 10, 100, 120);

        loadApp();

        expect(document.getElementById("stockList").textContent)
            .toContain("AAPL");
    });

    it("handles zero investment without dividing by zero", () => {
        addStock("AAPL", 10, 0, 120);

        expect(document.getElementById("return").textContent)
            .toBe("N/A");
    });

    // STOCK SEARCH TESTS

    it("searches stocks by ticker symbol", () => {
        const tickerInput = document.getElementById("ticker");

        tickerInput.value = "NVDA";

        tickerInput.dispatchEvent(
            new Event("input", { bubbles: true })
        );

        expect(document.getElementById("stockSuggestions").textContent)
            .toContain("NVIDIA Corporation");
    });

    it("searches stocks by company name", () => {
        const tickerInput = document.getElementById("ticker");

        tickerInput.value = "Apple";

        tickerInput.dispatchEvent(
            new Event("input", { bubbles: true })
        );

        expect(document.getElementById("stockSuggestions").textContent)
            .toContain("AAPL");
    });

    it("selects a stock from autocomplete suggestions", () => {
        const tickerInput = document.getElementById("ticker");

        tickerInput.value = "Apple";

        tickerInput.dispatchEvent(
            new Event("input", { bubbles: true })
        );

        document.querySelector(".stock-suggestion").click();

        expect(tickerInput.value).toBe("AAPL");

        expect(document.getElementById("stockSuggestions").hidden)
            .toBe(true);
    });

    // COMPANY INFORMATION TESTS

    it("displays company information for a supported stock", () => {
        addStock("NVDA", 10, 100, 120);

        expect(document.getElementById("companyInfo").hidden)
            .toBe(false);

        expect(document.getElementById("companyName").textContent)
            .toBe("NVIDIA Corporation");

        expect(document.getElementById("companySector").textContent)
            .toBe("Technology");

        expect(document.getElementById("companyIndustry").textContent)
            .toBe("Semiconductors");
    });

    it("displays company information using the Info button", () => {
        addStock("AAPL", 10, 100, 120);
        addStock("NVDA", 5, 100, 150);

        const infoButton = findHoldingButton("Info");

        expect(infoButton).toBeDefined();

        infoButton.click();

        expect(document.getElementById("companyTicker").textContent)
            .toBe("AAPL");

        expect(document.getElementById("companyName").textContent)
            .toBe("Apple Inc.");
    });

    it("identifies ETFs correctly", () => {
        addStock("VOO", 5, 400, 450);

        expect(document.getElementById("companyType").textContent)
            .toBe("ETF");
    });

    it("handles unsupported company information", () => {
        addStock("XYZ", 10, 100, 120);

        expect(document.getElementById("companyInfo").hidden)
            .toBe(true);

        expect(document.getElementById("companyEmpty").hidden)
            .toBe(false);

        expect(document.getElementById("companyEmpty").textContent)
            .toContain("Company information is unavailable for XYZ.");
    });

});


// ==========================================
// HISTORICAL PORTFOLIO PERFORMANCE TESTS
// ==========================================

describe("Historical Portfolio Performance", () => {

    beforeEach(() => {
        vi.restoreAllMocks();
        localStorage.clear();

        vi.spyOn(window, "alert")
            .mockImplementation(() => {});

        loadApp();
    });

    function getHistory() {
        return JSON.parse(
            localStorage.getItem("portfolioHistory") || "[]"
        );
    }

    it("starts with an empty portfolio history", () => {
        expect(getHistory()).toHaveLength(0);

        expect(
            document.getElementById("historyCount").textContent
        ).toBe("0");

        expect(
            document.getElementById("clearHistory").disabled
        ).toBe(true);
    });

    it("records the first portfolio snapshot", () => {
        addStock("AAPL", 10, 100, 120);

        const history = getHistory();

        expect(history).toHaveLength(1);
        expect(history[0].value).toBe(1200);
        expect(history[0].timestamp).toBeDefined();

        expect(
            document.getElementById("historyCount").textContent
        ).toBe("1");
    });

    it("records a snapshot when a stock price changes", () => {
        addStock("AAPL", 10, 100, 120);

        vi.spyOn(window, "prompt")
            .mockReturnValue("150");

        findHoldingButton("Update Price").click();

        const history = getHistory();

        expect(history).toHaveLength(2);
        expect(history[0].value).toBe(1200);
        expect(history[1].value).toBe(1500);
    });

    it("calculates historical value changes correctly", () => {
        addStock("AAPL", 10, 100, 100);

        vi.spyOn(window, "prompt")
            .mockReturnValue("150");

        findHoldingButton("Update Price").click();

        expect(
            document.getElementById("historyStart").textContent
        ).toBe("$1,000.00");

        expect(
            document.getElementById("historyCurrent").textContent
        ).toBe("$1,500.00");

        expect(
            document.getElementById("historyChange").textContent
        ).toBe("+$500.00");

        expect(
            document.getElementById("historyReturn").textContent
        ).toBe("+50.00%");
    });

    it("calculates negative historical changes correctly", () => {
        addStock("NVDA", 10, 100, 100);

        vi.spyOn(window, "prompt")
            .mockReturnValue("80");

        findHoldingButton("Update Price").click();

        expect(
            document.getElementById("historyChange").textContent
        ).toBe("-$200.00");

        expect(
            document.getElementById("historyReturn").textContent
        ).toBe("-20.00%");

        expect(
            document.getElementById("historyReturn").className
        ).toBe("negative");
    });

    it("avoids duplicate consecutive snapshots", () => {
        addStock("AAPL", 10, 100, 120);

        vi.spyOn(window, "prompt")
            .mockReturnValue("120");

        findHoldingButton("Update Price").click();

        expect(getHistory()).toHaveLength(1);
    });

    it("preserves historical data after reloading", () => {
        addStock("AAPL", 10, 100, 120);

        vi.spyOn(window, "prompt")
            .mockReturnValue("150");

        findHoldingButton("Update Price").click();

        loadApp();

        const history = getHistory();

        expect(history).toHaveLength(2);
        expect(history[1].value).toBe(1500);

        expect(
            document.getElementById("historyCount").textContent
        ).toBe("2");
    });

    it("records a zero portfolio value after removing all holdings", () => {
        addStock("AAPL", 10, 100, 120);

        findHoldingButton("Remove").click();

        const history = getHistory();

        expect(history).toHaveLength(2);
        expect(history[1].value).toBe(0);

        expect(
            document.getElementById("historyReturn").textContent
        ).toBe("-100.00%");
    });

    it("clears historical data without deleting stock holdings", () => {
        addStock("AAPL", 10, 100, 120);

        vi.spyOn(window, "confirm")
            .mockReturnValue(true);

        document.getElementById("clearHistory").click();

        expect(getHistory()).toHaveLength(0);

        expect(
            document.getElementById("historyCount").textContent
        ).toBe("0");

        expect(
            document.getElementById("holdings").textContent
        ).toBe("1");

        const savedStocks = JSON.parse(
            localStorage.getItem("stocks")
        );

        expect(savedStocks).toHaveLength(1);
        expect(savedStocks[0].ticker).toBe("AAPL");
    });

    it("preserves historical data when clearing is canceled", () => {
        addStock("AAPL", 10, 100, 120);

        vi.spyOn(window, "confirm")
            .mockReturnValue(false);

        document.getElementById("clearHistory").click();

        expect(getHistory()).toHaveLength(1);

        expect(
            document.getElementById("historyCount").textContent
        ).toBe("1");
    });

});

