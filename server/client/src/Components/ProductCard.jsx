import { Link } from "react-router-dom";

export default function ProductCard({ product }) {

  return(
    <Link to={`/product/${product.id}`} style={{textDecoration:"none"}}>

      <div className="product-card">

        {product.imageUrl && (
          <img src={product.imageUrl} alt={product.title}/>
        )}

        <h3>{product.title}</h3>

        <p>${product.price}</p>

      </div>

    </Link>
  )
}