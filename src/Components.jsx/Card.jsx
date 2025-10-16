import "bootstrap/dist/css/bootstrap.min.css";
import "./Components.css"

function Card(){
    return <div>
        <div className="bg-white shadow-lg rounded-2xl p-6 hover:scale-[1.02] transition-transform duration-300">
      <h2 className="text-2xl font-semibold text-gray-800 mb-2">title</h2>
      <p className="text-gray-600 mb-4">description</p>
      <div className="flex justify-between text-sm text-gray-500">
        <p>By author</p>
        <p>date</p>
      </div>
    </div>
    </div>
}

export default Card