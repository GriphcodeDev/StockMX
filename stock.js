export class Stock{
    constructor(targetEl, name, player){
        this.Player = player;
        this.name = name;
        this.targetEl = targetEl;
        this.value = 100;
        this.HTML = this.buildHTML();
        this.ValueHTML = this.HTML.querySelector("p");
        this.status = this.HTML.querySelector("span")
        
    }

    buildHTML(){
        let html = document.createElement("div");
        html.classList.add("stock");
        let text = document.createElement("h3");
        let value = document.createElement("p");
        let status = document.createElement("span");
        status.classList.add("statusStock")
        value.classList.add("stockPrice");
        value.innerText = this.value;
        text.innerText = this.name;
        html.append(value,status,text);

        html.addEventListener("click", () => {
            this.Player.Transaction(this.name, this.value);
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

        if(R < this.value) {
            this.ValueHTML.style.color = "yellow";
            this.status.innerText = "▲"
            this.status.style.color = "yellow"
            

        } else if (R > this.value) {
            this.ValueHTML.style.color = "red";
            this.status.innerText = "▼"
            this.status.style.color = "red"
        }

        
    }
  
        

    draw(){
        this.ValueHTML.style.fontSize = "20px";
        this.ValueHTML.style.fontFamily = "Sans Serif";


        this.ValueHTML.innerText = this.value;
    }
}
