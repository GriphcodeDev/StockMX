export class Stock{
    constructor(targetEl, name, player){
        this.Player = player;
        this.name = name;
        this.targetEl = targetEl;
        this.value = 1;
        this.HTML = this.buildHTML();
        this.ValueHTML = this.HTML.querySelector("p");
        this.tickRate = 0.1;
        this.tickTimer = 0;
        this.history = [];
    }

    buildHTML(){
        let html = document.createElement("div");
        html.classList.add("stock");
        let text = document.createElement("h3");
        let value = document.createElement("p");
        value.innerText = this.value;
        text.innerText = this.name;
        html.append(value, text);

        html.addEventListener("click", () => {
            this.Player.recive(this);
        })

        this.targetEl.append(html);
        return html;
    }



    update(deltaTime){

        this.tickTimer += deltaTime;

        if(this.tickTimer >= this.tickRate){
            this.tickTimer -= this.tickRate;



            let R = Math.random() * 1;

            let formula = R * 4 / 0.05;

            if(R > 0.9){
                this.value += 1
            } else if (R < 0.1){
                this.value -= 1
            }


            if(R < this.value) {
                this.ValueHTML.style.color = "green";

            } else if (R > this.value) {
                this.ValueHTML.style.color = "red";
            }

            this.history.push(this.value);
            console.log(this.history.push(this.value))

        }

        
    }
  
        

    draw(){
        this.ValueHTML.style.fontSize = "20px";
        this.ValueHTML.style.fontFamily = "Sans Serif";


        this.ValueHTML.innerText = this.value;
    }
}
