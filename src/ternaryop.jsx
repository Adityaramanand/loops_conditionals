//Ternary Operator (Most Common in JSX) 
//Use case: Pass / Fail + Dynamic Styling  
import React from 'react';

export default function result({ marks }) {
    return (
        <>
        <h1>2. Ternary condition:</h1>
            <h2>RESULT:</h2>
            <h3>marks:{marks}</h3>
            <h3 style={{
                color: marks >= 50 ? "green" : "red"
            }}>{marks >= 50 ? "Pass" : "Fail"}</h3>
        </>
    )
}

