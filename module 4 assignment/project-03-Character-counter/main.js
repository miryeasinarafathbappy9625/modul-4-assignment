
const textInput = document.getElementById("textInput");
const charCount = document.getElementById("charCount");
const wordCount = document.getElementById("wordCount");


textInput.addEventListener("input", function(){

    // Character count
    charCount.innerText = textInput.value.length;


    // Word count
    let text = textInput.value.trim();

    if(text === ""){
        wordCount.innerText = 0;
    }
    else{
        wordCount.innerText = text.split(/\s+/).length;
    }

});