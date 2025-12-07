const months = document.getElementById("months");

function createMonths(textArray) {
    months.innerHTML = "";

    textArray.forEach(text => {
        const div = document.createElement("div");
        div.className = "month-box";
        div.textContent = text;
        months.appendChild(div);
    });
} 

function colorMonth(className) {
    const divs = months.querySelectorAll(".month-box");
    divs.forEach(div => div.classList.add(className));
}

function btnWinter() {
    document.body.style.backgroundImage = "url('images/winterr.jpg')";
    createMonths(['December', 'January', 'February']);
    colorMonth("color-winter")
}

function btnSpring() {
    document.body.style.backgroundImage = "url('images/spring.jpg')";
    createMonths(['March', 'April', 'May']);
    colorMonth("color-spring")
}

function btnSummer() {
    document.body.style.backgroundImage = "url('images/summer.jpg')";
    createMonths(['June', 'July', 'August']);
    colorMonth("color-summer")
}

function btnAutumn() {
    document.body.style.backgroundImage = "url('images/autumn.jpg')";
    createMonths(['September', 'October', 'November']);
    colorMonth("color-autumn")
}

