alert("a");
console.log("qw");
function calcular(){
    let num=Number(document.getElementById ("numero"  ).value);
    switch (num){
        case 1:
            document.getElementById("respuesta").innerHTML="el dia es domingo";
            break;
        case 2:
            document.getElementById("respuesta").innerHTML="el dia es lunes";
            break;
        case 3:
            document.getElementById("respuesta").innerHTML="el dia es martes";
            break;
        case 4:
            document.getElementById("respuesta").innerHTML="el dia es miercoles";
            break;
        case 4:
            document.getElementById("respuesta").innerHTML="el dia es jueves";
            break;
        case 6:
            document.getElementById("respuesta").innerHTML="el dia es viernes";
            break;         
        default: 
         document.getElementById("respuesta").innerHTML="el dia no existe"
         break
    } 
} 
     
 
