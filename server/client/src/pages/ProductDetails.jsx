import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function ProductDetails() {

  const { id } = useParams();

  const [product,setProduct] = useState(null);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {

    api.get(`/products/${id}`)
      .then(res => setProduct(res.data))
      .catch(err => console.error(err));

  },[id])

  if(!product){
    return <p>Loading...</p>
  }

  return(
    <div className="container">

      <div className="product-details">

        {product.imageUrl && (
          <img
            src={product.imageUrl}
            alt={product.title}
          />
        )}

        <div className="product-info">

          <h1>{product.title}</h1>

          <p className="price">
            ${product.price}
          </p>

          <p className="description">
            {product.description}
          </p>
          
        <button onClick={() => addToCart(product)}>
            Add to Cart
        </button>

        </div>

      </div>

    </div>
  )
}