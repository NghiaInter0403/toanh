const cards = document.querySelectorAll(".project-card")

cards.forEach(card=>{
card.addEventListener("mousemove",(e)=>{

let x = e.offsetX
let y = e.offsetY

card.style.transform =
`rotateY(${(x-150)/10}deg) rotateX(${-(y-100)/10}deg)`

})

card.addEventListener("mouseleave",()=>{
card.style.transform="rotateY(0) rotateX(0)"
})

})