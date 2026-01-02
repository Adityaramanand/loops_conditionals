import React,{useState} from "react";
export default function ProductFilter({ products }) { 

  const [selectedCategory, setSelectedCategory] = useState("All"); 

 

  const categories = [ 

    "All", 

    ...new Set(products.map(p => p.category)) 

  ]; 

 

  const filteredProducts = 

    selectedCategory === "All" 

      ? products 

      : products.filter(p => p.category === selectedCategory); 

 

  return ( 

    <> 
<h1>16. Product Filter Using Set and State</h1>
      <select onChange={e => setSelectedCategory(e.target.value)}> 

        {categories.map(cat => ( 

          <option key={cat}>{cat}</option> 

        ))} 

      </select> 

 

      <ul> 

        {filteredProducts.map(({ id, name }) => ( 

          <li key={id}>{name}</li> 

        ))} 

      </ul> 

    </> 

  ); 

} 