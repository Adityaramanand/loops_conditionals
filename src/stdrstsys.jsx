import React from "react";
export default function stdlist({ students }) {

    return (
        <>
            <h1>12. Student Results System</h1>
            {students.map(({ id, name, marks }) => {
            const status = marks >= 50 ? "pass" : "fail";
            return(
            <div key={id} style={{ marginBottom: "10px" }}>
                <h4>{name}</h4>

                <p>Marks: {marks}</p>

                <p style={{ color: status === "Pass" ? "green" : "red" }}>

                    {status}

                </p>

            </div>

            )
})}
        </>
    )
}