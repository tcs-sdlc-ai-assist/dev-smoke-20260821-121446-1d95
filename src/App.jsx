import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import LandingPage from './pages/LandingPage.jsx';
import RequireAuth from './router/RequireAuth.jsx';
import RequireAdmin from './router/RequireAdmin.jsx';
import { getLatestPosts, getSession } from './lib/storage.js';

/** Compose external storage contracts, global chrome, and all SPA routes. */
export default function App() { const user = getSession(); const posts = getLatestPosts(); const Placeholder = ({ title }) => <main className="mx-auto max-w-3xl px-4 py-16"><h1 className="text-3xl font-bold">{title}</h1><p className="mt-3 text-slate-600">This area is supplied by its sibling application cluster.</p></main>; return <BrowserRouter><Navbar user={user}/><Routes><Route path="/" element={<LandingPage posts={posts}/>}/><Route path="/login" element={<Placeholder title="Sign in"/>}/><Route path="/member" element={<RequireAuth><Placeholder title="My space"/></RequireAuth>}/><Route path="/admin" element={<RequireAdmin><Placeholder title="Admin"/></RequireAdmin>}/><Route path="*" element={<Placeholder title="Page not found"/>}/></Routes><Footer/></BrowserRouter>; }
