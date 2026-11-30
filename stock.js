export class Stock{
    constructor(targetEl, name, player){
        this.Player = player;
        this.name = name;
        this.targetEl = targetEl;
        this.value = 1;
        this.HTML = this.buildHTML();
        this.ValueHTML = this.HTML.querySelector("p");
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
        let R = Math.random();
        if(R > 0.7){
            this.value += 1
        } else if (R < 0.3){
            this.value -= 1
        }


        if(R < this.value) {
            this.ValueHTML.style.color = "green";

        } else if (R > this.value) {
            this.ValueHTML.style.color = "red";
        }
    }

    draw(){
        this.ValueHTML.style.fontSize = "20px"
        this.ValueHTML.innerText = this.value;
    }
}