function encriptar(){
    let e=0;
    let n=0;
    let textoe="";

    textoe = document.getElementById("textoe").value;
    document.getElementById("rta").innerHTML="Respuesta: " + textoe;

    e=Number(document.getElementById("valore").value);
    document.getElementById("rta").innerHTML=document.getElementById("rta").innerHTML + "<br> El valor de E es: " + e;

    n=Number(document.getElementById("valorn").value);
    document.getElementById("rta").innerHTML=document.getElementById("rta").innerHTML + "<br> EL valor de N es: " + n;

}