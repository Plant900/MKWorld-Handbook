import { courseName, courses, routes } from "../../data";
import { Link } from "../../lib/Link";
import { paths } from "../../lib/router";
import { useTitle } from "../../lib/use-title";

/** Every course and route. Filtering comes in a later step. */
export function HomePage() {
  useTitle();

  return (
    <>
      <h1>MKWorld Handbook</h1>

      <section>
        <h2>Courses</h2>
        <ul>
          {courses.map((course) => (
            // `key` lets React match list items between renders.
            // https://react.dev/learn/rendering-lists#keeping-list-items-in-order-with-key
            <li key={course.id}>
              <Link to={paths.course(course.id)}>{course.name}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Routes</h2>
        <ul>
          {routes.map((route) => (
            <li key={`${route.from}__${route.to}`}>
              <Link to={paths.route(route.from, route.to)}>
                {courseName(route.from)} → {courseName(route.to)}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
