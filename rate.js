let btn = document.querySelectorAll(".no");
let result = document.getElementById("result");
let rating = 0;

btn.forEach(function(button){            
   button.addEventListener("click", function(){
     
      rating = this.textContent;

      btn.forEach(function(buttons){    
         buttons.style.backgroundColor = "";
      });

      this.style.backgroundColor = "white"; 
   });
});


let submit = document.getElementById("smbt");
let page1 = document.getElementById("main");
let page2 = document.getElementById("main2");




submit.addEventListener("click", function(){
    result.textContent = rating;
    page1.style.display = "none";
    page2.style.display = "block";
});









































// btn.forEach(function(button){

//     button.addEventListener("click", function(){

//         btn.style.color = "white";

//     });

// });

// let smtbtn = document.getElementById("smbt");


 


