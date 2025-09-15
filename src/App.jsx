import { useState } from "react";
import Userpreview from "../Userpreview";
import "./App.css";

function App() {
  const [student, setStudent] = useState({
    name:  "",
    roll:  "",
    dept:  "",
    year:  "",
    photo: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "photo" && files.length > 0) {
      setStudent({ ...student, photo: URL.createObjectURL(files[0]) }); 
    } else {
      setStudent({ ...student, [name]: value });
    }
  };

  return (
    <div className="app">
      <h1>Student ID Card Generator</h1>
      <form className="form">
        <input type="text" name="name" placeholder="Enter Student Name" value={student.name} onChange={handleChange}/>
        <input type="text" name="roll" placeholder="Enter Roll Number" value={student.roll}  onChange={handleChange}/>
        <input type="text" name="dept" placeholder="Enter Department" value={student.dept} onChange={handleChange}/>
        <input type="text" name="year" placeholder="Enter Year" value={student.year} onChange={handleChange}/>
        <input type="file" name="photo" accept="image/*" onChange={handleChange}/>
      </form>

     <Userpreview student={student} />

    </div>
  );
}

export default App;
