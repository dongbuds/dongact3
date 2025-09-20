import React from "react";

function StudentCard({ name, age, course }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      borderRadius: "10px",
      padding: "15px",
      margin: "10px",
      width: "250px",
      boxShadow: "2px 2px 10px rgba(0,0,0,0.1)"
    }}>
      <h2>{name}</h2>
      <p><strong>Age:</strong> {age}</p>
      <p><strong>Course:</strong> {course}</p>
    </div>
  );
}

export default StudentCard;
