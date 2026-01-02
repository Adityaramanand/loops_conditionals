import React from "react";
function loopusgfor(){
    const items = [];
    
    for(let i=1; i<= 5;i++){
        items.push(<li key={i}>number- {i}</li>)
    }

    return(
        <>
        <h1>11. for Loop </h1>
        <ul>
            {items}
        </ul>
    </>
)}
export default loopusgfor;