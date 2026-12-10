const card = document.querySelector(".matchingcard");
const frontside = document.querySelector(".front");
const backside = document.querySelector(".back");
const togglefront = document.querySelector(".togglefront");
const toggleback= document.querySelector(".toggleback")

togglefront.addEventListener('click', (e) =>
{
    card.classList.toggle('flip__card')
    frontside.classList.toggle('hide')
}) 



/* const card = document.querySelector(".matchingcard");
const frontside = document.querySelector(".front");
const backside = document.querySelector(".back");
const togglefront = document.querySelector(".togglefront");
const toggleback= document.querySelector(".toggleback")

togglefront.addEventListener('click', (e) =>
{
    card.classList.toggle('flip__card')
    card.classList.toggle('change_bg')

    frontside.classList.toggle('hide')
    backside.classList.toggle('show')
})

toggleback.addEventListener('click', (e) =>
{
    card.classList.toggle('flip__card')
    card.classList.toggle('change_bg')

    frontside.classList.toggle('hide')
    backside.classList.toggle('show')
}) */