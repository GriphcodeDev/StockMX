import { Stock } from "./stock.js";
import { Player } from "./player.js";
import { Graph } from "./graph.js";
export class GameManager {
  constructor(targetEl) {
    
    this.targetEl = targetEl;
    this.deltaTime = 0.5;
    this.lastTime = 0;
    this.isRunning = true;
    this.frameRequest = null;
    this.#init();
    this.loop;
    this.Player = new Player();
    this.Stock = new Stock(targetEl, "Redbull", this.Player);
    this.Stock1 = new Stock(targetEl, "Pringles", this.Player);
    this.Stock2 = new Stock(targetEl, "Kinder", this.Player);
    this.Player.money;
    
            
    this.Graph = new Graph(targetEl);
    this.Graph1 = new Graph(targetEl);
    this.targetEl.append(this.Player.wallet());
    
  }

  #init() {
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
    this.Stock.update(deltaTime);
    this.Stock1.update(deltaTime);
    this.Stock2.update(deltaTime);

    
  }

  draw(){
    this.Stock.draw();
    this.Stock1.draw();
    this.Stock2.draw();
    this.Graph.draw(this.Stock.history);
    
  }


}

