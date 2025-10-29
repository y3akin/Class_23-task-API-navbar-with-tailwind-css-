import React, { useEffect, useState } from "react";
import "./product.css";

export default function Product() {
   let [products, setProducts] = useState([]);

   useEffect(() => {
      fetch("https://dummyjson.com/products")
         .then((res) => res.json())
         .then((data) => setProducts(data.products));
   }, []);

   console.log(products);
   return (
      <div>
         <div className="all_items">
            {products.map((items) => (
               <div className="product_box">
                  <img src={items.thumbnail} alt={"Image of " + items.title} />
                  <div className="details">
                     <h2>{items.title}</h2>
                     <p>{items.description}</p>
                     <h3>Price: ${items.price}</h3>
                     <button>Buy Now</button>
                  </div>
               </div>
            ))}
         </div>
      </div>
   );
}
