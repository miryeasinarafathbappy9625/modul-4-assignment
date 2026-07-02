function showHidePassword(){

    let password = document.getElementById("password");
    let btn = document.querySelector("button");


    if(password.type === "password"){

        password.type = "text";
        btn.innerText = "Hide";

    }else{

        password.type = "password";
        btn.innerText = "Show";

    }

}
