import React, { useState, useEffect } from "react";

function AddEditStudentForm({ addStudent, updateStudent, editingStudent, setEditingStudent }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingStudent) {
      setName(editingStudent.name);
      setEmail(editingStudent.email);
      setAge(editingStudent.age);
    } else {
      setName("");
      setEmail("");
      setAge("");
    }
  }, [editingStudent]);

  const validate = () => {
    let tempErrors = {};
    if (!name) tempErrors.name = "Name is required";
    if (!email) tempErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) tempErrors.email = "Email is invalid";
    if (!age) tempErrors.age = "Age is required";
    else if (isNaN(age)) tempErrors.age = "Age must be a number";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const student = { id: editingStudent ? editingStudent.id : Date.now(), name, email, age };
    if (editingStudent) updateStudent(student);
    else addStudent(student);
    setName("");
    setEmail("");
    setAge("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
      {errors.name && <span style={{color:"red"}}>{errors.name}</span>}
      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      {errors.email && <span style={{color:"red"}}>{errors.email}</span>}
      <input placeholder="Age" value={age} onChange={(e) => setAge(e.target.value)} />
      {errors.age && <span style={{color:"red"}}>{errors.age}</span>}
      <button type="submit">{editingStudent ? "Update" : "Add"} Student</button>
      {editingStudent && <button type="button" onClick={() => setEditingStudent(null)}>Cancel</button>}
    </form>
  );
}

export default AddEditStudentForm;