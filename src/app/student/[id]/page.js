"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axios from "axios";
import Link from "next/link";

export default function StudentDetail() {
  const { id } = useParams();
  const [student, setStudent] = useState(null);

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const res = await axios.get(`http://localhost:4000/students/${id}`);
        setStudent(res.data);
      } catch (err) {
        console.error("Error fetching student:", err);
      }
    };
    fetchStudent();
  }, [id]);

  if (!student) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white flex items-center justify-center p-6">
      <div className="bg-gray-800 p-8 rounded-xl shadow-lg max-w-md w-full text-center">
        <h1 className="text-3xl font-bold mb-4">{student.name}</h1>
        <p className="text-lg">🎓 Roll No: {student.rollNo}</p>
        <p className="text-lg">🏫 Class: {student.class}</p>
        <Link
          href="/"
          className="mt-6 inline-block bg-purple-600 px-4 py-2 rounded-lg hover:bg-purple-800 transition"
        >
          ⬅ Back to Home
        </Link>
      </div>
    </div>
  );
}
