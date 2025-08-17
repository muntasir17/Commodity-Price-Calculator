let scrollRevealOption = {
    distance: "15px",
    duration: 400,
};
ScrollReveal().reveal(".conta", {
    ...scrollRevealOption,
    origin: "top",
});
ScrollReveal().reveal(".conta", {
     ...scrollRevealOption,
     delay: 400,
});

let inp = document.querySelector(".inp");
let checkBtn = document.querySelector(".checkBtn");
let comoDity = document.querySelector(".comoDity");
let exchangeName = document.querySelector(".exchangeName");
let comodityName = document.querySelector(".comodityName");
let priceOf = document.querySelector(".price");
checkBtn.addEventListener("click",()=>{
comoDity.classList.remove("hidden");    
let input = inp.value;
let url = 'https://api.api-ninjas.com/v1/commodityprice?name=' + input
fetch(url , {
headers: { 
'X-Api-Key': 'FxIIfne1F11VDaFrvODTcg==t7fkU4TSrkUw5VVA'
}
})
.then(response => response.json())
.then(data =>  {
if(input === ""){
exchangeName.innerHTML = `Enter A Name`;
}else{
exchangeName.innerHTML = `Exchange : ` + data.exchange;
comodityName.innerHTML = `Product : ` + data.name;
priceOf.innerHTML = `Price : $ ` + data.price;
}
});
});





