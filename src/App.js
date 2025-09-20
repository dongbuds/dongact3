import React from "react";
import StudentCard from "./StudentCard";

function App() {
  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "50px" }}>
      <StudentCard name="Neil" age={20} course="Computer Science" />
      <StudentCard name="Jester" age={22} course="Information Technology" />
      <StudentCard name="Cardio" age={19} course="Business Management" />
    </div>
  );
}

export default App;
