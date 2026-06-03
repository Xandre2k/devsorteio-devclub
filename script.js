const botao = document.querySelector(".button-sorteio");
const output = document.querySelector(".output");
function genNumber(){

const min = Math.ceil(document.querySelector(".inputOne").value);
const max = Math.floor(document.querySelector(".inputTwo").value);
    if (!min && min !== 0 || !max && max !== 0) {
        output.textContent = "Preencha os dois campos!";
        output.style.display = "block";
        return;
    }

 if (min > max) {
        output.textContent = "O valor inicial deve ser menor que o final!";
        output.style.display = "block";
        return;
    }


const result = Math.floor(Math.random () * (max - min + 1)) + min;

output.textContent = `Número sorteado: ${result}`;
output.style.display = "block"
}

botao.addEventListener("click",genNumber)