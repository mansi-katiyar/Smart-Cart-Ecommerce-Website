
import { useState } from "react";
import axios from "axios";

export default function Admin(){
  const [name,setName]=useState("");
  const [price,setPrice]=useState("");

  const addProduct=async()=>{
    await axios.post("http://localhost:5000/api/products",{name,price});
    alert("Added");
  };

  return (
    <div>
      <h1>Admin</h1>
      <input onChange={e=>setName(e.target.value)} placeholder="Name"/>
      <input onChange={e=>setPrice(e.target.value)} placeholder="Price"/>
      <button onClick={addProduct}>Add</button>
    </div>
  );
}
