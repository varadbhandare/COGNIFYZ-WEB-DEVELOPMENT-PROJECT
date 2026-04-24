document.addEventListener("DOMContentLoaded", function(){
    const colors = [
        "#11e5f0",
        "#f011e5",
        "#d9f011",
        "#11f0ad",
        "black"
    ];
    const btn = document.getElementById("colorBtn");
    if(!btn)return;
    btn.addEventListener("click", function(){
        document.body.style.animation = "none";
        document.body.style.backgroundImage = "none";
        document.body.style.backgroundColor = colors[Math.floor(Math.random()*colors.length)]; 
    });
});