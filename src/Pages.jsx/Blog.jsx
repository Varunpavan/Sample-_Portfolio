import "bootstrap/dist/css/bootstrap.min.css";
import "./Pages.css"
function Blog(){
    return <div>
        <div className="page portfolio p-10">
    <h1 className="text-3xl font-bold text-center mb-10">My Projects</h1>

    <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
      {[
        { title: "ServeIt", tech: "React, Node.js, MongoDB", desc: "Urban Company clone with live tracking & JWT auth." },
        { title: "Netflix Clone", tech: "HTML, CSS, JS", desc: "Replica of Netflix homepage with responsive UI." },
        { title: "FinTalk", tech: "React, OpenAI API", desc: "AI-powered finance chatbot for Gen Z users." },
      ].map((item, index) => (
        <div key={index} className="card bg-white rounded-2xl p-6 shadow hover:shadow-lg transition">
          <h2 className="text-xl font-semibold mb-2">{item.title}</h2>
          <p className="text-gray-600 mb-2">{item.desc}</p>
          <p className="text-sm text-gray-500 mb-4">Tech: {item.tech}</p>
          <button className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition">
            View More
          </button>
        </div>
      ))}
    </div>
  </div>
    </div>
}

export default Blog