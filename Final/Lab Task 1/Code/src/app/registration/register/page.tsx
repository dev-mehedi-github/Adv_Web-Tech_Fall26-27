//src/app/registration/register/page.tsx
"use client";

import { useState } from "react";
import {
    initialCourses,
    student,
    MAX_CREDITS,
    MAX_SEATS,
} from "../data";

type Course = (typeof initialCourses)[number];

// Course Row Component
function CourseRow({
    course,
    onTake,
}: {
    course: Course;
    onTake: (code: string) => void;
}) {
    return (
        <tr>
            <td>{course.code}</td>
            <td>{course.name}</td>
            <td>{course.credits}</td>
            <td>
                {course.prereq.length > 0
                    ? course.prereq.join(", ")
                    : "None"}
            </td>
            <td>{course.enrolled} / {MAX_SEATS}</td>
            <td>
                {course.enrolled === MAX_SEATS ? (
                    <span className="full">FULL</span>
                ) : (
                    <span className="available">
                        {MAX_SEATS - course.enrolled} seats left
                    </span>
                )}
            </td>
            <td>
                <button onClick={() => onTake(course.code)}>
                    Take
                </button>
            </td>
        </tr>
    );
}

// Registered List Component
function RegisteredList({
    registered,
    onDrop,
}: {
    registered: Course[];
    onDrop: (code: string) => void;
}) {
    return (
        <div className="card">
            <h2>Registered Courses</h2>

            {registered.length === 0 ? (
                <p>No courses registered yet.</p>
            ) : (
                registered.map((c) => (
                    <div key={c.code} className="registered-item">
                        <span>
                            {c.code} - {c.name} ({c.credits} credits)
                        </span>

                        <button onClick={() => onDrop(c.code)}>
                            Drop
                        </button>
                    </div>
                ))
            )}

            <h3>
                Total credits:{" "}
                {registered.reduce((sum, c) => sum + c.credits, 0)} / {MAX_CREDITS}
            </h3>
        </div>
    );
}

// Main Register Page
export default function RegisterPage() {
    const [courses, setCourses] = useState(initialCourses);
    const [registered, setRegistered] = useState<Course[]>([]);
    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("");

    // Take Course Function
    function takeCourse(code: string) {
        const course = courses.find((c) => c.code === code);

        if (!course) return;

        // 1. Duplicate Check
        if (registered.some((c) => c.code === code)) {
            setMessage("You have already taken " + course.code + ".");
            setMessageType("error");
            return;
        }

        // 2. Prerequisite Check
        const missing = course.prereq.find(
            (p) => !student.completed.includes(p)
        );

        if (missing) {
            setMessage(
                "Cannot take " + course.code +
                ". Prerequisite not completed: " + missing + "."
            );
            setMessageType("error");
            return;
        }

        // 3. Seat Limit Check
        if (course.enrolled >= MAX_SEATS) {
            setMessage(course.code + " is FULL (40/40).");
            setMessageType("error");
            return;
        }

        // 4. Credit Limit Check
        const totalCredits = registered.reduce(
            (sum, c) => sum + c.credits,
            0
        );

        if (totalCredits + course.credits > MAX_CREDITS) {
            setMessage(
                "Cannot take " + course.code +
                ". Credit limit is 17 (you have " + totalCredits + " cr)."
            );
            setMessageType("error");
            return;
        }

        // Registration Successful
        setRegistered([...registered, course]);

        setCourses(
            courses.map((c) =>
                c.code === code
                    ? { ...c, enrolled: c.enrolled + 1 }
                    : c
            )
        );

        setMessage(course.code + " registered successfully.");
        setMessageType("success");
    }

    // Drop Course Function
    function dropCourse(code: string) {
        const course = registered.find((c) => c.code === code);

        if (!course) return;

        setRegistered(
            registered.filter((c) => c.code !== code)
        );

        setCourses(
            courses.map((c) =>
                c.code === code
                    ? { ...c, enrolled: c.enrolled - 1 }
                    : c
            )
        );

        setMessage(course.code + " dropped successfully.");
        setMessageType("success");
    }

    return (
        <div>
            {/* Header */}
            <h1>Course Registration</h1>

            {/* Success Message */}
            {message && messageType === "success" && (
                <p className="success">{message}</p>
            )}

            {/* 1. Student Information */}
            <div className="card">
                <h2>Student Information</h2>

                <p><b>Student:</b> {student.name}</p>
                <p><b>Student ID:</b> {student.id}</p>
                <p>
                    <b>Completed Courses:</b>{" "}
                    {student.completed.join(", ")}
                </p>
            </div>

            {/* 2. Registered Courses */}
            <RegisteredList
                registered={registered}
                onDrop={dropCourse}
            />

            {/* 3. Available Courses */}
            <h2>Available Courses</h2>

            <table>
                <thead>
                    <tr>
                        <th>Code</th>
                        <th>Name</th>
                        <th>Credits</th>
                        <th>Prerequisite</th>
                        <th>Seats</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {courses.map((c) => (
                        <CourseRow
                            key={c.code}
                            course={c}
                            onTake={takeCourse}
                        />
                    ))}
                </tbody>
            </table>

            {/* Error Popup */}
            {message && messageType === "error" && (
                <div className="modal-overlay">
                    <div className="modal">
                        <h2>Error!</h2>

                        <p>{message}</p>

                        <button
                            onClick={() => {
                                setMessage("");
                                setMessageType("");
                            }}
                        >
                            OK
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
