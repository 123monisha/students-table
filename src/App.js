import React, { useState } from "react";
import StudentTable from "./components/StudentTable";
import AddEditStudentForm from "./components/AddEditStudentForm";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);
  const [loading, setLoading] = useState(false);

  const addStudent = (student) => {
    setLoading(true);
    setTimeout(() => {
      setStudents([...students, { id: Date.now(), ...student }]);
      setLoading(false);
    }, 500);
  };

  const updateStudent = (student) => {
    setLoading(true);
    setTimeout(() => {
      setStudents(
        students.map((s) => (s.id === student.id ? student : s))
      );
      setEditingStudent(null);
      setLoading(false);
    }, 500);
  };

  const deleteStudent = (id) => {
    if (window.confirm("Are you sure you want to delete?")) {
      setLoading(true);
      setTimeout(() => {
        setStudents(students.filter((s) => s.id !== id));
        setLoading(false);
      }, 500);
    }
  };

  return (
    <div className="App">
      <h1>Students Table</h1>
      {loading && <p>Loading...</p>}
      <AddEditStudentForm
        addStudent={addStudent}
        updateStudent={updateStudent}
        editingStudent={editingStudent}
        setEditingStudent={setEditingStudent}
      />
      <StudentTable
        students={students}
        setEditingStudent={setEditingStudent}
        deleteStudent={deleteStudent}
      />
    </div>
  );
}

export default App;