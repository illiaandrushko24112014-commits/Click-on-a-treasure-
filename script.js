let score = 0;

let counter = document.getElementById("counter");
let treasure1 = document.getElementById("treasure1");
let treasure2 = document.getElementById("treasure2");
let treasure3 = document.getElementById("treasure3");
let treasure4 = document.getElementById("treasure4");

function collectTreasure(treasure) {
    if (treasure.innerHTML === "💎") {
        score = score + 1;
        counter.innerHTML = "Зібрано скарбів: " + score;
        treasure.innerHTML = "✅";
        treasure.style.backgroundColor = "lightgreen";
    }
}

treasure1.onclick = function () {
    collectTreasure(treasure1);
};

treasure2.onclick = function () {
    collectTreasure(treasure2);
};

treasure3.onclick = function () {
    collectTreasure(treasure3);
};

treasure4.onclick = function () {
    collectTreasure(treasure4);
};