import { Link, NavLink } from 'react-router-dom';

/** Render public and role-aware navigation for the current external session. */
export default function Navbar({ user }) {
  const linkClass = ({ isActive }) => `rounded px-3 py-2 text-sm font-medium ${isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-700 hover:bg-slate-100'}`;
  return <header className="border-b border-slate-200 bg-white"><nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3" aria-label="Main navigation"><Link className="text-lg font-bold text-indigo-700" to="/">PageTurner</Link><div className="flex items-center gap-1"><NavLink className={linkClass} to="/">Home</NavLink>{user && <NavLink className={linkClass} to="/member">My space</NavLink>}{user?.role === 'admin' && <NavLink className={linkClass} to="/admin">Admin</NavLink>}{user ? <span className="ml-2 flex items-center gap-1 text-sm text-slate-700" aria-label={`${user.role} account`}><span aria-hidden="true">{user.avatar}</span>{user.username}</span> : <NavLink className={linkClass} to="/login">Sign in</NavLink>}</div></nav></header>;
}
