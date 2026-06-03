const botao = document.querySelector(".button-sorteio");
const output = document.querySelector(".output");
function genNumber(){

    const minInput = document.querySelector(".inputOne").value;
    const maxInput = document.querySelector(".inputTwo").value;
   if (minInput === "" || maxInput === "") {
        output.textContent = "Preencha os dois campos!";
        output.style.display = "block";
        return;
    }
    const min = Math.ceil(document.querySelector(".inputOne").value);
    const max = Math.floor(document.querySelector(".inputTwo").value);
 

 if (min >= max) {
        output.textContent = "O valor inicial deve ser menor que o final!";
        output.style.display = "block";
        return;
    }


const result = Math.floor(Math.random () * (max - min + 1)) + min;

output.textContent = `Número sorteado: ${result}`;
output.style.display = "block"
}

botao.addEventListener("click",genNumber)