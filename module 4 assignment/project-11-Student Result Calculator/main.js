function calculate(){

    let bangla = Number(document.getElementById("bangla").value);

    let english = Number(document.getElementById("english").value);

    let math = Number(document.getElementById("math").value);


    let total = bangla + english + math;


    let average = total / 3;


    let grade;


    if(average >= 80){
        grade = "A+";
    }
    else if(average >= 70){
        grade = "A";
    }
    else if(average >= 60){
        grade = "A-";
    }
    else if(average >= 50){
        grade = "B";
    }
    else if(average >= 40){
        grade = "C";
    }
    else{
        grade = "F";
    }



    document.getElementById("result").innerHTML = 
    `
    Total Marks: ${total} <br>
    Average Marks: ${average.toFixed(2)} <br>
    Grade: ${grade}
    `;

    let bangla.value = '';
    let english.value = '';
    let math.value = '';

}

