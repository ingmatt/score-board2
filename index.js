
let homeScore = document.getElementById("home-score")
let guestScore = document.getElementById("guest-score")


function addPoints(team, points) {
    if (team === "home" ){
        homeScore.textContent = Number(homeScore.textContent) + points
    } else if (team === "guest"){
        guestScore.textContent = Number(guestScore.textContent) + points
    }
}

function resetGame() {
    homeScore.textContent = 0
    guestScore.textContent = 0
}

window.addPoints = addPoints;
window.resetGame = resetGame;
