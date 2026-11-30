export class Player{
    constructor(){
        this.money = 100;
        this.totalProfit = 0;
        this.totalLoss = 0;
  

    }

    wallet() {
        let displayWallet = document.createElement("div");
        displayWallet.style.width = 100 + "px";
        displayWallet.style.height = 50 + "px";
        displayWallet.style.backgroundColor = "purple";
        displayWallet.style.padding = 50 + "px";
        displayWallet.style.color = "white";
        


        displayWallet.innerText = this.money + "$ - Current Balance";
        
        return displayWallet;
    }

 
    recive(stock){
        console.log(stock);
    }
}