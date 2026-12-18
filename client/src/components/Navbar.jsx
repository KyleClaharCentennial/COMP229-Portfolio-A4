import { Link } from 'react-router-dom';
import { apiUrl, getAuth, clearAuth } from '../auth';

function Navbar() {
  const auth = getAuth();   // null when nobody is signed in

  const handleSignOut = async () => {
    await fetch(apiUrl("/auth/signout"));   // tells the backend to clear its cookie
    clearAuth();                            // forgets the token and user in the browser
    window.location.assign("/");
  };

  return (
    <nav>
      {/* Custom logo image */}
      <img src="/logo.png" alt="My portfolio logo" width="68" height="48" style={{ marginRight: '16px' }} />
      <Link to="/">Home </Link>
      <Link to="/about">About </Link>
      <Link to="/projects">Projects </Link>
      <Link to="/education">Education </Link>
      <Link to="/services">Services </Link>
      <Link to="/contact">Contact </Link>
      {auth ? (
        <>
          <span>Hello, {auth.user.name} ({auth.user.role}) </span>
          <button onClick={handleSignOut}>Sign Out</button>
        </>
      ) : (
        <>
          <Link to="/signin">Sign In </Link>
          <Link to="/signup">Sign Up </Link>
        </>
      )}
    </nav>
  );
}

export default Navbar;