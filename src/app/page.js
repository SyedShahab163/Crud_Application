"use client";
import { useState, useEffect } from "react";
import axios from "axios";

export default function Home() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: "", rollNo: "", class: "" });
  const [editingId, setEditingId] = useState(null);

  // Fetch students
  const getStudents = async () => {
    try {
      const res = await axios.get("http://localhost:4000/students");
      setStudents(res.data || []);
    } catch (err) {
      console.error("❌ Error fetching students:", err.message);
    }
  };

  useEffect(() => {
    getStudents();
  }, []);

  // Handle input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add / Update Student
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:4000/students/${editingId}`, form);
        setEditingId(null);
      } else {
        await axios.post("http://localhost:4000/students", form);
      }
      setForm({ name: "", rollNo: "", class: "" });
      getStudents();
    } catch (err) {
      console.error("❌ Error saving student:", err.message);
    }
  };

  // Delete
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:4000/students/${id}`);
      getStudents();
    } catch (err) {
      console.error("❌ Error deleting student:", err.message);
    }
  };

  // Edit
  const handleEdit = (student) => {
    setForm(student);
    setEditingId(student._id);
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 py-10 px-4">
      <h1 className="text-3xl font-bold text-center mb-10">
        🎓 Students Management
      </h1>

      {/* Form */}
      <div className="max-w-lg mx-auto bg-white p-6 rounded-lg shadow-md mb-10">
        <h2 className="text-xl font-semibold mb-4">
          {editingId ? "✏️ Update Student" : "➕ Add Student"}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            className="w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
            required
          />
          <input
            type="number"
            name="rollNo"
            placeholder="Roll No"
            value={form.rollNo}
            onChange={handleChange}
            className="w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
            required
          />
          <input
            type="text"
            name="class"
            placeholder="Class"
            value={form.class}
            onChange={handleChange}
            className="w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
            required
          />
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
          >
            {editingId ? "Update" : "Add"}
          </button>
        </form>
      </div>

      {/* Students List */}
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold mb-6">📋 Student Records</h2>
        <div className="space-y-4">
          {students.length > 0 ? (
            students.map((s, index) => (
              <div
                key={s._id || index}
                className="bg-white p-5 rounded-lg shadow flex justify-between items-center"
              >
                <div>
                  <p className="font-bold text-lg">{s.name}</p>
                  <p className="text-gray-600">Roll No: {s.rollNo}</p>
                  <p className="text-gray-600">Class: {s.class}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(s)}
                    className="bg-yellow-500 text-white px-4 py-2 rounded-md hover:bg-yellow-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(s._id)}
                    className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-center">
              🚫 No students found. Add one above.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
