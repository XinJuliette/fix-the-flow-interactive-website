const card = document.querySelector(".card");
const frontside = document.querySelector(".front");
const backside = document.querySelector(".back");
const toggleButton = document.querySelector(".contact__toggle")

toggleButton.addEventListener("click",(e) => {
    /* Dit laat het kaartje draaien en verandert de classes */
    card.classList.toggle("flip__card")
    /* toggle om hide en show te wisselen. Wanneer de front-side zichtbaar is, wordt de backside onzichtbaar en vice versa */
    frontside.classList.toggle("hide")
    backside.classList.toggle("show")
})