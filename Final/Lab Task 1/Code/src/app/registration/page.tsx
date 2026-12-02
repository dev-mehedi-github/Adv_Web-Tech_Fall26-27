
import Link from "next/link";
import { student } from "./data";

export default function RegistrationPage() {
  return (
    <div>
      <h1>AIUB Course Registration System</h1>

      <h2>Welcome, {student.name}</h2>

      <div className="card">
        <p><b>Student ID:</b> {student.id}</p>

        <p><b>Completed Courses:</b></p>

        <ul>
          {student.completed.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>

      <h2>Registration Rules</h2>

      <div className="card">
        <p>1. No duplicate course registration.</p>
        <p>2. Complete all course prerequisites.</p>
        <p>3. Course must have an available seat (maximum 40).</p>
        <p>4. Total registered credits cannot exceed 17.</p>
      </div>

      <Link href="/registration/register">
        <button>Start Registration</button>
      </Link>
    </div>
  );
}
