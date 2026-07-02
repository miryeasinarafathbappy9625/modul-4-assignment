function generatePassword(){

    const characters = 
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&";

    let password = "";

    let length = 8; // minimum 8 character

    for(let i = 0; i < length; i++){

        let randomIndex = Math.floor(Math.random() * characters.length);

        password += characters[randomIndex];
    }

    document.getElementById("password").value = password;
}