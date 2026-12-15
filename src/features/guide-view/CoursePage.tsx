import { courseName, getRoutesFrom } from "../../data";
import { Link } from "../../lib/Link";
import { paths } from "../../lib/router";
import { useTitle } from "../../lib/use-title";
import type { Course } from "../../types";
import { GuideView } from "./GuideView";

/**
 * Receives an already-found `Course`, never an ID: looking it up and
 * handling "not found" is the App's job, so this component never has to
 * deal with `undefined`.
 */
export function CoursePage({ course }: { course: Course }) {
  useTitle(course.name);
  const routesFrom = getRoutesFrom(course.id);

  return (
    <>
      <h1>{course.name}</h1>
      <GuideView guide={course} />

      {routesFrom.length > 0 && (
        <section>
          <h2>Routes from here</h2>
          <ul>
            {routesFrom.map((route) => (
              <li key={route.to}>
                <Link to={paths.route(route.from, route.to)}>
                  → {courseName(route.to)}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
