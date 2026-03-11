import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function AddProduct(){

  const [title,setTitle] = useState("");
  const [price,setPrice] = useState("");
  const [description,setDescription] = useState("");
  const [imageUrl,setImageUrl] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    api.post("/products",{
      title,
      price:Number(price),
      description,
      imageUrl
    })
    .then(() => {
      alert("Product added successfully");
      navigate("/");
    })
    .catch(err => {
      console.error(err);
      alert("Error adding product");
    });
  };

  return(
    <div className="auth-container">

    <form className="auth-card" onSubmit={handleSubmit}>

  <h1>Add Product</h1>

  <input
  type="text"
  placeholder="Product Title"
  value={title}
  onChange={(e)=>setTitle(e.target.value)}
  />

  <input
  type="number"
  placeholder="Price"
  value={price}
  onChange={(e)=>setPrice(e.target.value)}
  />

  <input
  type="text"
  placeholder="Image URL"
  value={imageUrl}
  onChange={(e)=>setImageUrl(e.target.value)}
  />

  {/* IMAGE PREVIEW */}
  {imageUrl && (
    <img
      src={imageUrl}
      alt="preview"
      style={{
        width:"100%",
        borderRadius:"6px",
        marginTop:"10px"
      }}
    />
  )}

  <textarea
  placeholder="Description"
  value={description}
  onChange={(e)=>setDescription(e.target.value)}
  className="textarea"
  />

  <button type="submit">
    Add Product
  </button>

</form>


    </div>
  )
}