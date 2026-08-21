import { Navigate, useLocation } from 'react-router-dom';
import { getSession } from '../lib/storage.js';

/** Redirect unauthenticated visitors to sign in while retaining their intended location. */
export default function RequireAuth({ children }) { const location = useLocation(); return getSession() ? children : <Navigate to="/login" replace state={{ from: location.pathname }} />; }
