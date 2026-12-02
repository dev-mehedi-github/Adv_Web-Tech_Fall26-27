import { notFound } from "next/navigation";
import Link from "next/link";
import { initialCourses, student, MAX_SEATS } from "../../data";

export const instant = false;

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;

  const normalizeCode = (value: string) =>
    value.trim().replace(/\s+/g, "-").toUpperCase();

  const course = initialCourses.find(
    (c) => normalizeCode(c.code) === normalizeCode(code)
  );

  if (!course) {
    notFound();
  }

  const eligible = course.prereq.every((p) =>
    student.completed.includes(p)
  );

  const missing = course.prereq.find(
    (p) => !student.completed.includes(p)
  );

  return (
    <div>
      <h1>Course Details</h1>

      <div className="card">
        <h2>{course.name}</h2>

        <p><b>Course Code:</b> {course.code}</p>
        <p><b>Credits:</b> {course.credits}</p>

        <p>
          <b>Prerequisite:</b>{" "}
          {course.prereq.length > 0
            ? course.prereq.join(", ")
            : "None"}
        </p>

        <p><b>Enrolled:</b> {course.enrolled} / {MAX_SEATS}</p>

        <h3>
          {eligible ? (
            <span className="available">Eligible</span>
          ) : (
            <span className="error">
              Not eligible: missing {missing}
            </span>
          )}
        </h3>
      </div>

      <Link href="/registration/courses">
        <button>Back to Courses</button>
      </Link>
    </div>
  );
}
