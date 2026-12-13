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
    if (n < 0 || n >= screens.length) {
        return;
    }
    step = n;
    screens.forEach((screen, i) => {
        screen.classList.toggle("active", i === n); 
    });
     [...progress.children].forEach((item, i) => {
        item.classList.toggle("on", i <= n);
    });

}

// select birthday cake 
function choosecake(cake) {
    document.getElementById("chosencake").textContent = cake;

    go(4);
}

// Change birthday person's name here
const birthdayName = "Ananya";

document.getElementById("nameA").textContent =
    birthdayName + "!";

document.getElementById("nameB").textContent =
    birthdayName;

document.getElementById("nameC").textContent =
    birthdayName + "!";
