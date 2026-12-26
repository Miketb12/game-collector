import { Navigate } from 'react-router-dom';
import PropTypes from 'prop-types';

// Shows the page only to logged-in users; everyone else goes to the login page.
function RequireAuth({ children }) {
  const authToken = localStorage.getItem('authToken');

  return authToken ? children : <Navigate to="/login" replace />;
}

RequireAuth.propTypes = {
  children: PropTypes.node.isRequired,
};

export default RequireAuth;
