import "./App.css";
import { students } from "./data.js";

function App() {

  return (
    <div className="container">
      {students.map((student, index) => (
        <div className="card" key={index}>
          <img src={student.img} alt={student.name} />
          <h2>{student.name}</h2>
          <p>{student.class}</p>
          <p className="hobby">{student.hobby}</p>
        </div>
      ))}
    </div>
  );
}

export default App;
