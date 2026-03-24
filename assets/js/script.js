const passwordBox  = document.getElementById("password");

const copycode = document.querySelector("i");

const lengthPass = 8;

const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerCase = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "!@#$%^&*()_+";


const allchar = upperCase  + lowerCase + numbers + symbols;


function createPassword(){
    let password = "";

    while(password.length < lengthPass){
        password  += allchar[Math.floor(Math.random() * allchar.length)];
    }

    passwordBox.value = password;
}
createPassword();

copycode.addEventListener("click", ()=>{
    navigator.clipboard.writeText(passwordBox.value)
})

