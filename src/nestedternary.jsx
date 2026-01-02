import React from 'react';
export default function Access({ isLoggedIn, isPremium }) { 

  return ( 

    <> 
<h1>6.Using nested ternary Access Control</h1>
      { 
        
        isLoggedIn 

          ? isPremium 

            ? <h3>Premium Content</h3> 

            : <h3>Free Content</h3> 

          : <h3>Please Login</h3> 

      } 

    </> 

  ); 

} 