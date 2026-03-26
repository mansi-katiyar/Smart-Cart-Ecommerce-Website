
import { useState } from "react";
import axios from "axios";

export default function Chatbot(){
  const [msg,setMsg]=useState("");
  const [res,setRes]=useState("");

  const send=async()=>{
    const r=await axios.post("http://localhost:5000/api/ai/chat",{msg});
    setRes(r.data.reply);
  };

  return (
    <div>
      <input onChange={e=>setMsg(e.target.value)} />
      <button onClick={send}>Ask</button>
      <p>{res}</p>
    </div>
  );
}
