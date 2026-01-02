import React from "react";
export default function ProductList() { 

  const [products, setProducts] = React.useState([ 

    { id: 1, name: "Laptop", price: 50000, stock: true }, 

    { id: 2, name: "Mouse", price: 500, stock: false } 

  ]); 

 

  return ( 

    <> 
    <h1>18.  Product List with Stock Status</h1>

      {products.map(({ id, name, price, stock }) => ( 

        <div key={id}> 

          <h4>{name}</h4> 

          <p>₹{price}</p> 

          <p style={{ color: stock ? "green" : "red" }}> 

            {stock ? "In Stock" : "Out of Stock"} 

          </p> 

        </div> 

      ))} 

    </> 

  ); 

} 