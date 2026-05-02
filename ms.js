import { complex, add, multiply } from "https://esm.sh/mathjs@11.8.0";
let canvas = document.getElementById("myCanvas")
canvas.width = window.innerWidth
canvas.height = window.innerHeight
let ctx = canvas.getContext('2d');
ctx.beginPath()
ctx.moveTo(0, 0)
let z = complex(2,3)

function checkIfInMandelbrotSet(z){
    let z2 = z
     for (let k = 0; k < 400; k++) {
        z2 = add(multiply(z2, z2),z)
     }
   //  console.log(z2)
     if (Math.sqrt(z2.re**2 + z2.im**2) < Infinity) {
        ctx.fillStyle = "black"
     }
     else{
        ctx.fillStyle = "red"
     }
}

ctx.strokeStyle = "red"
for (let i = -5; i < 5; i+= 0.01) {
    for (let j = -5; j < 5; j+= 0.01) {
        let z = complex(i,j)
        checkIfInMandelbrotSet(z)
        ctx.fillRect((i+5)*100,(j+5)*100,1,1)
      //   console.log(i)
        

    }
}
ctx.stroke()