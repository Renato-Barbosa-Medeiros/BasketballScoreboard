let atualHScore = document.getElementById("h-score")  
let atualGScore = document.getElementById("g-score") 

let hScore = 0
let gScore = 0


function home1() {
    hScore += 1 
    atualHScore.innerText = hScore
}
function home2() {
    hScore += 2 
    atualHScore.innerText = hScore
}
function home3() {
    hScore += 3
    atualHScore.innerText = hScore
}
function guest1() {
    gScore += 1 
    atualGScore.innerText = gScore
}
function guest2() {
    gScore += 2
    atualGScore.innerText = gScore
}
function guest3() {
    gScore += 3
    atualGScore.innerText = gScore
}










