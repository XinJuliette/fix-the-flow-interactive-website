const card = document.querySelector(".matchingcard");
const frontside = document.querySelector(".front");
const backside = document.querySelector(".back");
const toggleButton = document.querySelector(".toggle")

toggleButton.addEventListener('click', (e) =>
{
    card.classList.toggle('flip__card')
    card.classList.toggle('change_bg')

    frontside.classList.toggle('hide')
    backside.classList.toggle('show')
})