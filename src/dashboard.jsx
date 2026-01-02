//if–else (Outside JSX – Business Logic Heavy) 
// Use case: User authentication + role check 

import React from 'react';

  export default function Dashboard({ user }) { 
  let content;

  if (!user.isLoggedIn) { 

    content = <h3>Please login</h3>; 

  } else { 

    if (user.role === "admin") { 

      content = <h3>Welcome Admin</h3>; 

    } else { 

      content = <h3>Welcome User</h3>; 

    } 

  } 

 

  return ( 

    <> 
      <h1>1. User authentication</h1>
      <h2>Dashboard:</h2> 

      {content} 

    </> 

  ); 

  }