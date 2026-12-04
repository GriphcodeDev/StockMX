import { Player } from "./player.js";
import { StockManager } from "./StockManager.js";
export class GameManager {
  constructor(targetEl) {
    
    this.targetEl = targetEl;
    this.deltaTime = 0.5;
    this.lastTime = 0;
    this.isRunning = true;
    this.frameRequest = null;
    
    this.loop;
    this.Player = new Player();
    this.StockManager = new StockManager(targetEl, this.Player);
  
    this.Player.money;
    this.stocks = [];
    //this.targetEl.append(this.Player.wallet());


    this.#init();
  }

  async #init() {
    this.stocks = await this.StockManager.StockFetch();
    this.start();
    
  }

  start() {
    this.loop = requestAnimationFrame((t) => this.#gameLoop(t));
  }

  #gameLoop(currentTime) {
    if (!this.isRunning) return;
      this.deltaTime = (currentTime - this.lastTime) / 1000; 
      this.update(this.deltaTime);
      this.draw();
      
      this.lastTime = currentTime;
      this.loop = requestAnimationFrame((t) => this.#gameLoop(t));
  }



  update(deltaTime){
    this.stocks.forEach(stock => {
        stock.update(deltaTime);
    });
  }

  draw(){
    this.stocks.forEach(stock => {
        stock.draw();
    });
  }


}

