import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const[password,setPassword] = useState("")
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [symbolAllowed, setSymbolAllowed] = useState(false);
  const generatePassword =()=>{
      let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
      if(numberAllowed)
      {
        chars += "0123456789";
      }
      if(symbolAllowed)
      {
        chars += "!@#$%^&*()";
      }
      let pass = "";
      for(let i=0;i<length;i++)
      {
        const index = Math.floor(Math.random()*chars.length);
        pass+=chars.charAt(index);
        
      }
      setPassword(pass);   
  };
  useEffect(()=>{
        generatePassword();

  },[length,numberAllowed,symbolAllowed]);

  const copyPassword = () => {
    navigator.clipboard.writeText(password);
  };


  return (
    <div className="w-full h-screen flex justify-center items-center bg-slate-700">
      <div className="bg-slate-800 p-6 rounded-lg">
        <h1 className="text-4xl text-white font-bold mb-5 text-center">
          Password Generator
        </h1>

        {/* Input + Copy */}
        <div className="flex mb-4">
          <input
            type="text"
            value={password}
            placeholder="Password"
            className="bg-white p-2 w-80 rounded-l-md outline-none"
            readOnly
          />

          <button className="bg-blue-500 text-white px-4 rounded-r-md"
          onClick={copyPassword}>
            Copy
          </button>
        </div>

        {/* All controls in one row */}
        <div className="flex items-center gap-4 text-white">
          <div className="flex items-center gap-2">
            <input 
            type="range"
            value={length}
            min={8}
            max={30}
            onChange={(e)=>setLength(Number(e.target.value))}
            />
            <label>Length:{length}</label>
          </div>

          <div className="flex items-center gap-1">
            <input type="checkbox" 
            checked={numberAllowed}
            onChange={()=>setNumberAllowed(!numberAllowed)}
            />
            <label>Numbers</label>
          </div>

          <div className="flex items-center gap-1">
            <input type="checkbox"
            checked={symbolAllowed} 
            onChange={()=>setSymbolAllowed(!symbolAllowed)}
            />
            <label>Symbols</label>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
