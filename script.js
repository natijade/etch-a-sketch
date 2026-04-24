

const container = document.querySelector("#container");
const button = document.querySelector("#resetbutton");
const slider = document.querySelector("#sizeSlider");
const displayValue = document.querySelector("#sizeValue");


function createGrid(){

container.innerHTML = "";

let side = slider.value;
let totalSquares = side * side;
let squareSize = 560 / side;

for (let i = 0; i < totalSquares; i++ ){

    const div = document.createElement("div");
    div.classList.add("gridSquare");

    div.style.width = `${squareSize}px`;
    div.style.height = `${squareSize}px`;

    div.addEventListener("mouseenter", () => {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        div.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
    });
    container.appendChild(div)
    }};


slider.addEventListener('input', function(){
    let size = slider.value;
    displayValue.textContent = `${size} x ${size}`;
    createGrid()
});


button.addEventListener("click", () => {
createGrid();
})

createGrid();
    
    


//document.queryselector(input method, button or slider)
//create var = pixelSize = input from above method via addEventListerner
//create var = squareSize = 560px / pixelsize
//set height and width of gridSquare to squareSize
//call createGrid()
//