function telegram(){

window.open("https://t.me/F_i_1k")

}
const cards = document.querySelectorAll(".card");

window.addEventListener("scroll",()=>{

cards.forEach(card=>{

const top = card.getBoundingClientRect().top;

if(top < window.innerHeight - 100){

card.classList.add("show");

}

});

});