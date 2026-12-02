//src/app/registration/courses/page.tsx
import Link from "next/link";
import { initialCourses, MAX_SEATS } from "../data";

export default function CoursesPage() {
    return (
        <div>
            <h1>Offered Courses</h1>

            <table>
                <thead>
                    <tr>
                        <th>Course Code</th>
                        <th>Course Name</th>
                        <th>Credits</th>
                        <th>Prerequisite</th>
                        <th>Seats</th>
                        <th>Status</th>
                    </tr>
                </thead>

                <tbody>
                    {initialCourses.map((c) => (
                        <tr key={c.code}>
                            <td>
                                <Link
                                    href={`/registration/courses/${c.code.trim().replace(/\s+/g, "-").toUpperCase()}`}
                                >
                                    {c.code}
                                </Link>
                            </td>

                            <td>{c.name}</td>
                            <td>{c.credits}</td>

                            <td>
                                {c.prereq.length > 0 ? c.prereq.join(", ") : "None"}
                            </td>

                            <td>{c.enrolled} / {MAX_SEATS}</td>

                            <td>
                                {c.enrolled === MAX_SEATS
                                    ? <span className="full">FULL</span>
                                    : <span className="available">{MAX_SEATS - c.enrolled} seats left</span>}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
