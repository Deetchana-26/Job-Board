import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import { AuthProvider, useAuth } from './context/AuthContext';
import Home from './pages/Home';
import JobApplications from './pages/JobApplications';
import JobDetail from './pages/JobDetail';
import Login from './pages/Login';
import MyApplications from './pages/MyApplications';
import PostJob from './pages/PostJob';
import Register from './pages/Register';

function PrivateRoute({ children, role }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (role && user.role !== role)
    return <p style={{ padding: '2rem' }}>Access denied.</p>;
  return children;
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <div className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/jobs/:id" element={<JobDetail />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/post-job" element={
              <PrivateRoute role="employer">
                <PostJob />
              </PrivateRoute>
            }/>
            <Route path="/my-applications" element={
              <PrivateRoute role="jobseeker">
                <MyApplications />
              </PrivateRoute>
            }/>
            <Route path="/job-applications/:jobId" element={
              <PrivateRoute role="employer">
                <JobApplications />
              </PrivateRoute>
            }/>
          </Routes>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
