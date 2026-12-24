import { useEffect } from 'react';
import { matchPath, useLocation } from 'react-router-dom';

const SITE_NAME = 'Game Collector';

// Keep in step with the routes in App.jsx. The home page shows just the site name.
const PAGE_TITLES = {
  '/': '',
  '/login': 'Log In',
  '/register': 'Sign Up',
  '/discover': 'Discover',
  '/game-detail/:gameId': 'Game Details',
  '/random-games': 'Random Games',
  '/new-games': 'New Releases',
  '/user-detail': 'User Profile',
  '/wish-list': 'Wish List',
  '/owned-list': 'Owned List',
  '/search-results': 'Search Results',
  '/game/video': 'Game Video',
  '/developers': 'About Us',
};

// Sets the browser tab title to match the current route.
function PageTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    const route = Object.keys(PAGE_TITLES).find((path) => matchPath(path, pathname));
    const page = route ? PAGE_TITLES[route] : 'Page Not Found';
    document.title = page ? `${page} · ${SITE_NAME}` : SITE_NAME;
  }, [pathname]);

  return null;
}

export default PageTitle;
