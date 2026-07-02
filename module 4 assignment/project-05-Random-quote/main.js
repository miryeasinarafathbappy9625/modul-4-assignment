 // Quote Array
    const quotes = [
        "Success is not final, failure is not fatal.",
        "Dream big and work hard.",
        "Never give up, keep trying.",
        "Believe in yourself and your abilities.",
        "Every day is a new opportunity."
    ];


    function generateQuote(){

        // Random number generate
        let randomIndex = Math.floor(Math.random() * quotes.length);


        // Show quote
        document.getElementById("quote").innerText = quotes[randomIndex];

    }