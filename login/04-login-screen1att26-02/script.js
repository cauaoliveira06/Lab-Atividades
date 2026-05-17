const username = document.getElementById('username')
const erro = document.querySelector('#erro-user')
const senha = document.getElementById('password')
const erroPass = document.getElementById('erroPass')





function login() {
  if (username.value.length == 0) {
    erro.style.display = "flex"

  } else {
    erro.style.display = "none"
  }

  if (senha.value.length == 0) {
    erroPass.style.display = "flex"
  } else {
    erroPass.style.display = "none"

  } return


}

