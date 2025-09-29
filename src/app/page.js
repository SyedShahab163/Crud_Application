"use client";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Home() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: "", rollNo: "", class: "" });
  const [editingId, setEditingId] = useState(null);

  // Fetch students
  const getStudents = async () => {
    const res = await axios.get("http://localhost:3000/students");
    setStudents(res.data);
  };

  useEffect(() => {
    getStudents();
  }, []);

  // Handle form input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Create or Update
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await axios.put(`http://localhost:3000/students/${editingId}`, form);
      setEditingId(null);
    } else {
      await axios.post("http://localhost:3000/students", form);
    }
    setForm({ name: "", rollNo: "", class: "" });
    getStudents();
  };

  // Delete
  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:3000/students/${id}`);
    getStudents();
  };

  // Edit
  const handleEdit = (student) => {
    setForm(student);
    setEditingId(student._id);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-6">🎓 Students Management</h1>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 p-6 rounded-lg shadow-lg w-full max-w-md"
      >
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          className="w-full p-2 mb-3 rounded bg-gray-700"
          required
        />
        <input
          type="number"
          name="rollNo"
          placeholder="Roll No"
          value={form.rollNo}
          onChange={handleChange}
          className="w-full p-2 mb-3 rounded bg-gray-700"
          required
        />
        <input
          type="text"
          name="class"
          placeholder="Class"
          value={form.class}
          onChange={handleChange}
          className="w-full p-2 mb-3 rounded bg-gray-700"
          required
        />
        <button
          type="submit"
          className="w-full bg-purple-600 py-2 rounded hover:bg-purple-800"
        >
          {editingId ? "Update Student" : "Add Student"}
        </button>
      </form>

      {/* Students List */}
      <div className="mt-8 w-full max-w-2xl">
        {students.map((s) => (
          <div
            key={s._id}
            className="flex justify-between items-center bg-gray-800 p-4 mb-3 rounded-lg"
          >
            <div>
              <p className="font-bold">{s.name}</p>
              <p>Roll No: {s.rollNo}</p>
              <p>Class: {s.class}</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(s)}
                className="bg-yellow-500 px-3 py-1 rounded hover:bg-yellow-700"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(s._id)}
                className="bg-red-600 px-3 py-1 rounded hover:bg-red-800"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
