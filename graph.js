export class Graph {
    constructor(targetEl) {
        this.targetEl = targetEl;
        this.canvas = this.createCanvas();
        this.ctx = this.canvas.getContext("2d");
    }


    createCanvas() {
        let canvas = document.createElement("canvas");

        canvas.width = 1000;
        canvas.height = 100;

        canvas.style.position = "fixed";
        canvas.style.zIndex = 0;
        canvas.style.right = 0;

        this.targetEl.append(canvas);

        return canvas;
    }


    draw(history) {
        const ctx = this.ctx;

        const width = this.canvas.width;
        const height = this.canvas.height;

        this.ctx.fillStyle = "green";
        ctx.clearRect(0,0,width,height);

        if (history.length < 2) return;

        const min = Math.min(...history);
        const max = Math.max(...history);

        ctx.beginPath();
        ctx.strokeStyle = "green";
        ctx.lineWidth = 2;

        history.forEach((price, index) => {
            const x = (index / (history.length - 1)) * width;

            const y = height - ((price - min) / (max - min || 1)) * height;

            if (index === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        });

        ctx.stroke();
    }

}