

const formulario = document.querySelector(".form");

const divFirstName = document.getElementById("divName");
const primeiroNome = document.getElementById("firstname");

const divLastName = document.getElementById("divLastName");
const segundoNome = document.getElementById("lastname");

const divEmail = document.getElementById("divEmail");
const divPasswordd = document.getElementById("divPassword");

const img = document.querySelector(".img-error");
const imgLastName = document.querySelector(".img-error2");

const emailValue = document.getElementById("email");
const imgEmail = document.querySelector(".img-error3");

const passwordValue = document.getElementById("password");
const imgPassword = document.querySelector(".img-error4");


const btnEnviar = document.getElementById("btnSubmit");



btnEnviar.addEventListener("click", (e)=>{
    e.preventDefault();

    const nome = validarPrimeiroNome(primeiroNome.value.trim());
    const lastname = validadeSegundoNome(segundoNome.value.trim());
    const emailValidado = validarEmail(emailValue.value.trim());
    const validaPassword = validarPassword(passwordValue.value.trim());

    if (nome && lastname && emailValidado && validaPassword){
        console.log(nome, lastname, emailValidado,validaPassword);
        alert("Formulário enviado com sucesso!")
        
       

    } else{

        console.log("Erro validação!");
        return;
    }

     primeiroNome.value = "";
     segundoNome.value = "";
     emailValue.value = "";
     passwordValue.value = "";

})

const validarPrimeiroNome = (nome) => {
        
    const erroAntigo = divFirstName.querySelector(".error-msg");
    if(erroAntigo) erroAntigo.remove();

    primeiroNome.classList.remove("error", "sucess");
    imgLastName.style.display = "none";
    
    if(nome === ""){
        primeiroNome.classList.add("error");
        
        const p = document.createElement("p");
        p.textContent = "First Name cannot be empty";
        p.classList.add("error-msg");
        divFirstName.appendChild(p);
        
        imgLastName.style.display = "block";
        return false;
    }
    else{
        primeiroNome.classList.add("sucess");
        return {valido:true, valor:nome};
    }
}

const validadeSegundoNome = (lastname) => {

    const erroAntigo = divLastName.querySelector(".error-msg");
    if (erroAntigo) erroAntigo.remove();

    img.style.display = "none";

    segundoNome.classList.remove("error", "sucess");

    if(lastname === ""){
        segundoNome.classList.add("error");

        const p = document.createElement("p");
        p.textContent = "Last Name cannot be empty";
        p.classList.add("error-msg");
        divLastName.appendChild(p);

        img.style.display = "block";
        return false;
    } else{
        segundoNome.classList.add("sucess");
        return{valido:true, valor:lastname};
    }
}


const validarEmail = (email) => {

    const erroAntigo = divEmail.querySelector(".error-msg");
    if(erroAntigo) erroAntigo.remove();

    imgEmail.style.display = "none";

    emailValue.classList.remove("error", "sucess");

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      emailValue.classList.add("error");
      const p = document.createElement("p");
      p.textContent = "Looks like this is not an email";
      p.classList.add("error-msg");
      divEmail.appendChild(p);

      imgEmail.style.display = "block";
      return false;
    } else {
      emailValue.classList.add("sucess");
      return { valido: true, valor: email };
    }

}

const validarPassword = (password) => {

        const erroAntigo = divPasswordd.querySelector(".error-msg");
        if (erroAntigo) erroAntigo.remove();

        imgPassword.style.display = "none";

        passwordValue.classList.remove("error", "sucess");

        if(password === "" || password.length <= 6){
            passwordValue.classList.add("error");
            const p = document.createElement("p");
            p.textContent = "Password cannot be empty";
            p.classList.add("error-msg");
            divPasswordd.appendChild(p);

            imgPassword.style.display = "block";
            return false;
        } else{
            passwordValue.classList.add("sucess");
            return{ valido: true, valor: password };
        }
}
