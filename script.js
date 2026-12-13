const screens =
document.querySelectorAll(".screen");

let step = 0;

const progress =
document.getElementById("progress");

// Create progress indicators

progress.innerHTML = [...screens].map((screen, i) => {
    return `<i class="${i === 0 ? 'on' : ''}"></i>`;
}).join("");

//  change screen

function go(n) {
    step = n;
    screens.forEach((screen, i) => {
        screen.classList.toggle("active", i === n); 
    });
     [...progress.children].forEach((item, i) => {
        item.classList.toggle("on", i <= n);
    });

}

// select birthday cake 
function chooseCake(cake) {
    document.getElementById("chosenCake").textContent = cake;

    go(4);
}