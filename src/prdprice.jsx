import React from 'react';
export default function productlist({products}){
    return(
       <>
            <h1>8. Product List</h1>
            {products.map(({id,name,price})=> (
                <React.Fragment key={id}>
                    <p>Product Name: {name}</p>
                    <p style= {{color: price>1000 ? "red" : "green"}}>Price: ${price}</p>
                    <hr />
                </React.Fragment>
            ))}
        </>
    )
}