import React from 'react';
export default function Grade({score}){
let grade;
switch(true){
    case score>=90:
        grade="A";
        break;
    case score>=80:
        grade="B";
        break;
    case score>=70:
        grade="C";
        break;
    case score>=60:
        grade="D";
        break;
    default:
        grade="F";
}


return(
    <>
    <h1>5.switch case</h1>
    <h3>Student Score: {score} </h3>
        <h3>Student Grade: {grade}</h3>
    </>
);
}