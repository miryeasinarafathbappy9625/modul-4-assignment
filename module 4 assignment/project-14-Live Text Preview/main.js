const input = document.getElementById("textInput");
const preview = document.getElementById("preview");


input.addEventListener("input", function(){

    if(input.value === ""){
        preview.innerText = "Type Something...";
    }
    else{
        preview.innerText = input.value;
    }

});