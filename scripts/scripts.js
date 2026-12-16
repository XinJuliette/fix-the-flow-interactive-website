const meerButton = document.querySelector(".togglefront");
const minderButton = document.querySelector(".toggleback");
const card = document.querySelector(".matchingcard");

meerButton.addEventListener("click", toonMeer)
minderButton.addEventListener("click", toonMinder)

function toonMeer() {
    card.classList.add("is-open");
}
function toonMinder() {
    card.classList.remove("is-open");
}