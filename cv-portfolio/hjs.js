let sombre= false;
function so(){

    
    if (sombre){
        document.body.style.color = "black";
        document.body.style.backgroundColor = "white";
        document.getElementById("b").innerHTML = "Mode sombre";
        sombre=false;


        
    }
 
    else{
        document.body.style.backgroundColor = "black";
        document.body.style.color = "white";
        
        document.getElementById("b").innerHTML = "Mode clair";
        sombre=true
        
    }
            
}



