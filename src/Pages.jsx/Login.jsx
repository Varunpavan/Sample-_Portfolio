import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useContext } from "react";
import { Auth } from "../Context";
import "./Pages.css"
function Login(){
  let setAuthentication = useContext(Auth)
  const [userName, setUsername] = useState("")
  const [password, setPassword] = useState("")
    let navigate = useNavigate()
    let UserName = (event) =>{
      setUsername(event.target.value)
    }
    let PassworD = (event) =>{
      setPassword(event.target.value)
    }

    let submitForm = (event) =>{
      event.preventDefault()
        if(userName == "varun" && password == "varunpavansai"){
          localStorage.setItem("auth", true)
        setAuthentication(true)
        navigate("/dashboard")
        }else{
          alert("Invalid username or password")
        }
    
    }
    
    return <div>
        <div className="page login flex flex-col items-center justify-center h-screen">
    <div className="bg-white rounded-2xl p-8 shadow-lg w-80 text-center">
      <h1 className="text-2xl font-bold mb-2">
        Login to <span className="text-blue-500">SmartNav</span>
      </h1>
      <p className="text-gray-500 mb-6">Please enter your credentials</p>

      <form onSubmit={submitForm}>
        <input
        type="text"
        placeholder="Username"
        className="border w-full mb-3 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        onChange={UserName}
      />
      <input
        type="password"
        placeholder="Password"
        className="border w-full mb-5 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        onChange={PassworD}
      />
      <button type="submit" className="bg-blue-500 text-white px-5 py-2 rounded-md w-full hover:bg-blue-600 transition">
        Login
      </button>
      </form>
    </div>
  </div>

    </div>
}

export default Login