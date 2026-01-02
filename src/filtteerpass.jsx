import React from "react";
export default function passedstudents({students}){
    const passedstudent = students.filter(student => student.marks >=50); 
    return(
        <>
            <h1>13. Student Results System Using Filter</h1>
            {passedstudent.map(({ id, name, marks }) => (
                <p key={id}>
                    {name}-{marks}
               </p>
            ))}
        </>
    )
}