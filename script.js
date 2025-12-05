var timer = 60
var score = 0
var hitrn = 0

function hitting() {
    hitrn = Math.floor(Math.random() * 50)
    document.querySelector("#hit").textContent = hitrn
}

function timing() {
    var timerint = setInterval(function () {
        if (timer > 0) {
            timer--;
            document.querySelector("#time").textContent = timer;
        } else {
            clearInterval(timerint)
            document.querySelector(".pbtm").innerHTML=`<h1>Game over</h1>`
        }
    }, 1000)
}

function scoring() {
    score += 10
    document.querySelector("#score").textContent = score
}

document.querySelector(".pbtm").addEventListener("click", function (dets) {
    var clickednum = Number(dets.target.textContent)
    if (clickednum === hitrn) {
        hitting()
        makebubble()
        scoring()
    }
})

function makebubble() {
    var ble = ""
    for (i = 1; i <= 240; i++) {
        var rn = Math.floor(Math.random() * 50)
        ble += `<div class="bubble">${rn}</div>`
    }
    document.querySelector(".pbtm").innerHTML = ble
}

hitting()
timing()
makebubble()