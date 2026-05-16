import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  return (
    <nav>
      <Link to="/" className="logo">CareerConnect</Link>
      <ul>
        <li><Link to="/">Jobs</Link></li>
        {user && user.role === 'employer' && (
          <li><Link to="/post-job">Post a Job</Link></li>
        )}
        {user && user.role === 'jobseeker' && (
          <li><Link to="/my-applications">My Applications</Link></li>
        )}
        {!user ? (
          <>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/register">Register</Link></li>
          </>
        ) : (
          <li>
            <span style={{ color: '#aaa', fontSize: '0.9rem' }}>
              Hi, {user.name.split(' ')[0]}
            </span>{' '}
            <button onClick={handleLogout}>Logout</button>
          </li>
        )}
      </ul>
    </nav>
  );
}