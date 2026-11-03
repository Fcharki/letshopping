import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { setUserFromToken } from '../../redux/userSlice'; 

const AdminRoute = ({ children, allowDemo = true }) => {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector((state) => state.user.isAuthenticated);
  const isDemo = useSelector((state) => state.user.user?.isDemo);
  const [loading, setLoading] = useState(true); // Loading state for token verification

  useEffect(() => {
    const token = localStorage.getItem('token'); // Retrieve token from localStorage

    if (token) {
      dispatch(setUserFromToken({ token })); // Dispatch action to restore user from token
    }

    setLoading(false); // Token verification done, set loading to false
  }, [dispatch]);

  if (loading) {
    return <div>Loading...</div>; // Show loading indicator while checking token
  }

  // If not authenticated, redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  // The demo admin is read-only and cannot open mutation screens.
  if (!allowDemo && isDemo) {
    return <Navigate to="/admin/users" replace />;
  }

  return children;
};

export default AdminRoute;
