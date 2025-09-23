function inputName(nameId, classId, sub1Id, sub2Id, sub3Id, sub4Id, sub5Id){

    const a = document.getElementById(nameId).value;
    const b = document.getElementById(classId).value;
    const c = document.getElementById(sub1Id).value;
    const d = document.getElementById(sub2Id).value;
    const e = document.getElementById(sub3Id).value;
    const f = document.getElementById(sub4Id).value;
    const g = document.getElementById(sub5Id).value;
    const total = c + d + e + f + g;
    const percentage = total/500*100;
    if(percentage>=80){
        var grade = "A1";
        if(percentage>=70){
        var grade = "A";
        }
        if(percentage>=60){
        var grade = "B";
        }
        if(percentage>=50){
        var grade = "C";
        }
        if(percentage>=40){
        var grade = "D";
        }
    }else{
        var grade = "Fail";
    }
    if(grade === "A1"){
        var remarks = "Marvellous! You have proved yourself the best";
        if(grade === "A"){
        var remarks = "Excellent! Try to maintain your grade";
        }
    if(grade === "B"){
        var remarks = "Great! Keep it up";
        }
         if(grade === "C"){
        var remarks = "Not good, You can do better";
        }
         if(grade === "D"){
        var remarks = "Try to improve yourself!";
        }
         if(grade === "Fail"){
        var remarks = "Better luck next time!";
        }
    }




    console.log("Name: " + a)
    console.log("Class: " + b)
    console.log("Subject 1: " + c + "/100")
    console.log("Subject 2: " + d + "/100")
    console.log("Subject 3: " + e + "/100")
    console.log("Subject 4: " + f + "/100")
    console.log("Subject 5: " + g + "/100")
    console.log("Total Obtained Marks: " + total + "/500")
    console.log("Grade: " + grade)
    console.log("Percentage: " + percentage + "%")
    console.log("Remarks: " + remarks)



}