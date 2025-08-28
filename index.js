let a=document.getElementById("image");
let b=document.getElementById("buttonE1");
let c=document.getElementById("heading");
let islike=true;


 function  OnlikDislike(){

    if(islike){
    a. src="images/smile3.jpg";
    c.style.color="green";
    c.textContent="You like this post";
    b.style.backgroundColor="red";
    b.textContent="Dislike"
       islike=false;
    }
    else{
        c.textContent="You Dislike this post";
        c.style.color="red";
            a. src="images/sad dog.jpeg";
            b.style.backgroundColor="green";
                b.textContent="Like"
        islike=true;
    }
    


 }