import { getCourse, getRoute } from "./data";
import { CoursePage } from "./features/guide-view/CoursePage";
import { RoutePage } from "./features/guide-view/RoutePage";
import { HomePage } from "./features/home/HomePage";
import { NotFoundPage } from "./features/not-found/NotFoundPage";
import { CommandPalette } from "./features/search/CommandPalette";
import { assertNever } from "./lib/assert-never";
import { Link } from "./lib/Link";
import { paths, usePage, type Page } from "./lib/router";

function App() {
  const page = usePage();

  return (
    <>
      <header className="site-header">
        <Link to={paths.home()}>MKWorld Handbook</Link>
        <CommandPalette />
      </header>
      <main>{renderPage(page)}</main>
    </>
  );
}

/**
 * Picks the component for the current page. This is the only place where
 * URL params are turned into data, and where unknown IDs become a 404.
 */
function renderPage(page: Page) {
  switch (page.name) {
    case "home":
      return <HomePage />;

    case "course": {
      const course = getCourse(page.id);
      // `key` makes React start fresh when going from one course to
      // another, so state from the previous page (e.g. which shortcut was
      // open) doesn't carry over.
      // https://react.dev/learn/preserving-and-resetting-state#option-2-resetting-state-with-a-key
      return course ? (
        <CoursePage key={course.id} course={course} />
      ) : (
        <NotFoundPage />
      );
    }

    case "route": {
      const route = getRoute(page.from, page.to);
      return route ? (
        <RoutePage key={`${route.from}__${route.to}`} route={route} />
      ) : (
        <NotFoundPage />
      );
    }

    case "not-found":
      return <NotFoundPage />;

    default:
      return assertNever(page);
  }
}

export default App;
