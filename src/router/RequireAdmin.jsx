import { Navigate, useLocation } from 'react-router-dom';
import { getSession } from '../lib/storage.js';

/** Allow only externally supplied administrator sessions into admin routes. */
export default function RequireAdmin({ children }) { const location = useLocation(); return getSession()?.role === 'admin' ? children : <Navigate to="/login" replace state={{ from: location.pathname }} />; }
