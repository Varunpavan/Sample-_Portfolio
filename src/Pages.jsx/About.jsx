import "bootstrap/dist/css/bootstrap.min.css";
import "./Pages.css"
function About(){
    return <div>
        <div className="page about flex flex-col items-center text-center p-10">
    <img
      src="https://ik.imagekit.io/n2zfyqvnv/WhatsApp%20Image%202025-06-01%20at%205.28.45%20PM.jpeg?updatedAt=1748779931703"
      alt="Varun"
      className="rounded-full w-32 h-32 mb-6 shadow-lg"
    />
    <h1 className="text-3xl font-bold mb-2">About Me</h1>
    <p className="text-gray-600 max-w-2xl mb-6">
      I’m Varun, a Full Stack Developer who loves blending design with functionality.
      I build fast, responsive, and engaging web apps using React, Node.js, and modern tools.
    </p>
    <div className="flex gap-4 flex-wrap justify-center">
      {["React", "Node.js", "Tailwind", "SQL", "JavaScript"].map((skill) => (
        <span key={skill} className="px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm">
          {skill}
        </span>
      ))}
    </div>
  </div>

    </div>
}

export default About