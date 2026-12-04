import { Stock } from "./stock.js";

export class StockManager {
    constructor(targetEl, player) {
        this.stocks = [];
        this.targetEl = targetEl;
        this.player = player;
    }

    async StockFetch() {
        const res = await fetch("./stocks.json");

        if (!res.ok) {
            throw new Error("No stock response");
        }

        const data = await res.json();

        this.stocks = data.map(stockData => {
            return new Stock(this.targetEl, stockData.name, this.player);

        });

        return this.stocks;
    }


    




}