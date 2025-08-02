function factorial() {
    let num = Number(document.getElementById("numero").value);
    let facto = 1;
    for (let i = 1; i <= num; i++) {
        facto = facto * i;
    }
    document.getElementById("respuesta").innerHTML = "El factorial es " + facto;
}