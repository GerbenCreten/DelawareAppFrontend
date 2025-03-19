import React, { useEffect } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useGlobal } from '../contexts/Site.context';
import { useAuth } from '../contexts/Auth.context';

const RequireSite = () => {
  const { site } = useGlobal();
  const { isAuthed } = useAuth();

  useEffect(() => {
  }, [isAuthed, site]);

  if (isAuthed && !site) {
    return <Navigate to="/selectsite" replace />;
  }

  return <Outlet />;
};

export default RequireSite;
