
function randomColor(){

    let color = "#";

    let chars = "0123456789ABCDEF";


    for(let i=0;i<6;i++){

        color += chars[Math.floor(Math.random()*16)];

    }

    return color;

}



function generateGradient(){

    let color1 = randomColor();

    let color2 = randomColor();


    let gradient = 
    `linear-gradient(to right, ${color1}, ${color2})`;


    document.body.style.background = gradient;


    document.getElementById("code").innerText =
    `background: ${gradient};`;

}

