import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Home() {
  const students = ["Alexai", "John", "Priya", "Neha"];
  const navigate = useNavigate();

  const goToRiya = () => {
    navigate("/student/Riya");  
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Student List</h2>

      <ul style={{ listStyle: "none" }}>
        {students.map((student, index) => (
          <li key={index} style={{ marginBottom: "10px" }}>
            <Link to={`/student/${student}`}>
              {student}
            </Link>
          </li>
        ))}
      </ul>

      <button onClick={goToRiya}>
        Go to Default Student (Riya)
      </button>
    </div>
  );
}

export default Home;
