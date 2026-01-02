function UniqueCategories({ products }) { 

  const categories = [ 

    ...new Set(products.map(p => p.category)) 

  ]; 

 

  return (  

    <> 

      <h1>15.Categories Using Set</h1> 

      <ul> 

        {categories.map((cat, index) => ( 

          <li key={index}>{cat}</li> 

        ))} 

      </ul> 

    </> 

  ); 

} 
export default UniqueCategories;