const readInput = document.getElementById('textuser');
const btnCheck = document.getElementById('checkText');

const consonant = document.getElementById('resultConsonant');

const vowel = document.getElementById('resultVowel');

btnCheck.addEventListener('click', checkText)

function checkText() {

  const text = readInput.value;
  const vogais = "aeiouAEIOU";

  let contadorVogais = 0
  let contadorConsoante = 0

  for (let i = 0; i < text.length; i++) {
    if (vogais.includes(text[i])) {
      contadorVogais++
    } else if (/[a-zA-Z]/.test(text[i])) {
      contadorConsoante++
    }


  }
  vowel.textContent = contadorVogais
  consonant.textContent = contadorConsoante
}
