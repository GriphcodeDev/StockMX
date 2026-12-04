export class Player{
    constructor(){
        this.money = 1000;
        this.totalProfit = 0;
        this.totalLoss = 0;
        this.walletEl = this.wallet();
        
  

    }

    wallet() {
        let displayWallet = document.createElement("div");
        displayWallet.classList.add("wallet");
        


        displayWallet.innerText = [
            this.money + "$",
            this.totalLoss + "P",
            this.totalLoss + "L"

        ];
        
        document.getElementById("game").append(displayWallet);
        
        return displayWallet;
    }

    
    Transaction(stockname, stockvalue) {
       this.money -= stockvalue;
       this.walletEl.innerText = [
            this.money + "$",
            this.totalLoss + "P",
            this.totalLoss + "L"

        ];
    }


    recive(stockname, stockvalue){
        console.log(stockvalue);
    }
}
