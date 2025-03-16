import React, { useEffect } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useGlobal } from '../contexts/Site.context';
import { useAuth } from '../contexts/Auth.Context';

const RequireSite = () => {
  const { globalVar } = useGlobal();
  const { isAuthed } = useAuth();

  useEffect(() => {
  }, [isAuthed, globalVar]);

  if (isAuthed && !globalVar) {
    return <Navigate to="/selectsite" replace />;
  }

  return <Outlet />;
};

export default RequireSite;
