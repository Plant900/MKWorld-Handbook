import { courseName, getRoute } from "../../data";
import { Link } from "../../lib/Link";
import { paths } from "../../lib/router";
import { useTitle } from "../../lib/use-title";
import type { Route } from "../../types";
import { GuideView } from "./GuideView";

export function RoutePage({ route }: { route: Route }) {
  const from = courseName(route.from);
  const to = courseName(route.to);
  useTitle(`${from} → ${to}`);

  // Most routes also exist in the other direction; link to it if so.
  const reverse = getRoute(route.to, route.from);

  return (
    <>
      <h1>
        <Link to={paths.course(route.from)}>{from}</Link> →{" "}
        <Link to={paths.course(route.to)}>{to}</Link>
      </h1>
      {reverse && (
        <p>
          <Link to={paths.route(reverse.from, reverse.to)}>
            Reverse direction: {to} → {from}
          </Link>
        </p>
      )}
      <GuideView guide={route} />
    </>
  );
}
