import { Link } from "../../lib/Link";
import { paths } from "../../lib/router";
import { useTitle } from "../../lib/use-title";

export function NotFoundPage() {
  useTitle("Not found");

  return (
    <>
      <h1>Page not found</h1>
      <p>
        That course or route doesn't exist.{" "}
        <Link to={paths.home()}>Back to all courses</Link>
      </p>
    </>
  );
}
