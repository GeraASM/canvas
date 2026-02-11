const canvas = document.getElementById("canvas");
const ctx = canvas.getContext('2d');

canvas.width = 800;
canvas.height = 450;

const image1 = new Image();
image1.src = '/assets/youare.png';


image1.addEventListener('load', () => {
    ctx.drawImage(image1, 0, 0, canvas.width, canvas.height);
    const scannedImage =  ctx.getImageData(0, 0, canvas.width, canvas.height);
    const scannedData = scannedImage.data;
    for (let i = 0; i < scannedData.length; i +=4) {
        const total = scannedData[i] + scannedData[i+1] + scannedData[i+2];
        const averageColorValue = total/3;
        scannedData[i] = averageColorValue;
        scannedData[i+1] = averageColorValue;
        scannedData[i+2] = averageColorValue;
    }

    ctx.putImageData(scannedImage, 0, 0);
})
// canvas.style.backgroundColor = '#ff8';
// ctx.fillRect(300, 0, 100, 100);
// ctx.fillStyle= 'red';
// ctx.fillRect(100, 500, 100, 200);


// const getPaddle = () => ({
//     x: 0,
//     y: 0,
//     w: 200,
//     h: 30,
//     color: 'orange',
//     draw() {
//         ctx.fillStyle = this.color
//         ctx.fillRect(this.x, this.y, this.w, this.h)
//     }
// })

// class DrawRect {
//     constructor(x, y, w, h, color) {
//         this.x = x;
//         this.y = y;
//         this.w = w;
//         this.h = h;
//         this.color = color;
//     }

//     draw() {
//         ctx.fillStyle = this.color;
//         ctx.fillRect(this.x, this.y, this.w, this.h);
//     }
// }

// class DrawCircle {
//     constructor (x, y, radius, color, widthStroke) {
//         this.x = x;
//         this.y = y;
//         this.radius = radius;
//         this.color = color;
//         this.widthStroke = widthStroke;
//     }
//     draw() {
//         ctx.beginPath();
//         ctx.strokeStyle = this.color;
//         ctx.lineWidth = this.widthStroke;
//         ctx.arc(this.x, this.y, this.radius, Math.PI * 2, false);
//         ctx.stroke();
//         ctx.closePath();
//     }
// }
// let allCircles = [];

// for (let numbers = 1; numbers < 11; numbers++) {
//     let myCircle = new DrawCircle(10 * numbers, 10 * numbers, 70, 'red', 1);
//     allCircles.push(myCircle);
// }
// allCircles.forEach((circle) => circle.draw());

