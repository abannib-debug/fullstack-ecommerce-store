import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Register(){

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    api.post("/auth/register",{
      name,
      email,
      password
    })
    .then(res => {

      alert("Account created successfully");

      navigate("/login");

    })
    .catch(err => {

      alert("Registration failed");

    })
  }

  return(
    <div className="auth-container">

      <form className="auth-card" onSubmit={handleSubmit}>

        <h1>Register</h1>

        <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e)=>setName(e.target.value)}
        />

        <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
        />

        <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
        />

        <button type="submit">
          Register
        </button>

      </form>

    </div>
  )
}