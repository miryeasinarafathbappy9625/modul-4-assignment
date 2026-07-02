    let randomNumber = Math.floor(Math.random() * 100) + 1;


    function checkGuess(){

        let userGuess = Number(document.getElementById("guess").value);

        let result = document.getElementById("result");


        if(userGuess > randomNumber){

            result.innerHTML = "Too High 🔼";

        }
        else if(userGuess < randomNumber){

            result.innerHTML = "Too Low 🔽";

        }
        else if(userGuess == randomNumber){

            result.innerHTML = "Correct Answer 🎉";

        }
        else{

            result.innerHTML = "Please enter a number";

        }

    }


