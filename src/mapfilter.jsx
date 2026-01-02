function premiumProducts({ products }) { 

  return ( 

    <> 

      <h1>14. Premium Products</h1> 

 

      {products 

        .filter(product => product.price > 1000) 

        .map(({ id, name, price }) => ( 

          <p key={id} style={{ color: "red" }}> 

            {name} - ₹{price} 

          </p> 

        ))} 

    </> 

  ); 

} 
export  default premiumProducts;