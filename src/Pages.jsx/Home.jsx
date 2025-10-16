import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";
import React from "react"
import "./Pages.css"
function Home(){
    let navigate = useNavigate()
    let workBtn = () =>{
        navigate("/portfolio")
    }
    return <div>
        
  <div className="page home flex flex-col items-center justify-center text-center p-10">
    <h1 className="text-4xl font-bold mb-4">
      Hi, I’m <span className="text-blue-500">Varun</span> 👋
    </h1>
    <p className="text-lg text-gray-600 mb-6 max-w-xl">
      A Full Stack Developer passionate about building beautiful, scalable, and meaningful digital experiences.
    </p>
    <button onClick={workBtn} className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-full shadow-md transition">
      View My Work
    </button>
  </div>

    </div>
}

export default Home