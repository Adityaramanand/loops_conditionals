import React from 'react';
export default function WarningMessage({ balance,name }) { 

  return ( 

    <> 
    <h1>3. Logical AND , OR operator:</h1>

      <h3>Account Balance: ₹{balance}</h3> 

 

      {balance < 1000 && ( 

        <p style={{ color: "red" }}> 

          Low Balance Warning! 

        </p> 
        

      )} 
      <h1>4. User Profile</h1> 

      <p>Name: {name || "Guest User"}</p> 

    </> 

  ); 

} 