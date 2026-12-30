import { Link, NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import logo from '../../images/ApplyFlowLogo.png'
import { useAuth } from '../Context/AuthContext'
import supabase from '../../supabase/supabaseClient'
function Header(){
  const { session } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

const handleLogout = async () => {
    const { error } = await supabase.auth.signOut()

    if (error) {
        console.error(error.message)
        return
    }

    navigate('/login')
}
    return(
        <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link to="/" className="flex items-center" onClick={() => setMenuOpen(false)}>
          <img src={logo} alt="ApplyFlow" className="h-11 w-auto"/>
          </Link>

           <nav className="hidden items-center gap-2 md:flex">
             <NavLink to="/"
             className={({isActive}) => `rounded-xl px-5 py-3 text-base font-bold tracking-wide transition ${isActive ? "bg-indigo-50 text-indigo-700" : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"}`}>
              Home
             </NavLink>

             <NavLink to="/jobs"
             className={({isActive}) => `rounded-xl px-5 py-3 text-base font-bold tracking-wide transition ${isActive ? "bg-indigo-50 text-indigo-700" : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"}`}>
              Jobs
             </NavLink>
           </nav>

           <div className="hidden items-center gap-3 md:flex">
            <NavLink to="/dashboard"
             className={({isActive}) => `rounded-xl px-5 py-3 text-base font-bold transition ${isActive ? "bg-indigo-50 text-indigo-700" : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"}`}>
              Dashboard
             </NavLink>
 {session ? (
    <button onClick={handleLogout} className="rounded-xl border border-slate-200 px-5 py-3 text-base font-bold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50">
        Logout
    </button>
) : (
    <Link to="/login" className="rounded-xl bg-slate-950 px-5 py-3 text-base font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-indigo-700">
        Get started
    </Link>
)}
           </div>

          <button
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-700 md:hidden"
          >
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
              {menuOpen
                ? <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                : <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>}
            </svg>
          </button>
        </div>
        {menuOpen && (
          <nav className="border-t border-slate-100 bg-white px-5 py-4 md:hidden">
            <div className="mx-auto flex max-w-7xl flex-col gap-2">
              <NavLink onClick={() => setMenuOpen(false)} to="/" className={({isActive}) => `rounded-xl px-4 py-3 text-base font-semibold transition ${isActive ? "bg-indigo-50 text-indigo-700" : "text-slate-700 hover:bg-slate-50"}`}>Home</NavLink>
              <NavLink onClick={() => setMenuOpen(false)} to="/jobs" className={({isActive}) => `rounded-xl px-4 py-3 text-base font-semibold transition ${isActive ? "bg-indigo-50 text-indigo-700" : "text-slate-700 hover:bg-slate-50"}`}>Jobs</NavLink>
              <NavLink onClick={() => setMenuOpen(false)} to="/dashboard" className={({isActive}) => `rounded-xl px-4 py-3 text-base font-semibold transition ${isActive ? "bg-indigo-50 text-indigo-700" : "text-slate-700 hover:bg-slate-50"}`}>Dashboard</NavLink>
              {session ? (
                <button onClick={() => { setMenuOpen(false); handleLogout() }} className="mt-2 rounded-xl bg-slate-950 px-4 py-3 text-left text-base font-bold text-white">Logout</button>
              ) : (
                <Link onClick={() => setMenuOpen(false)} to="/login" className="mt-2 rounded-xl bg-slate-950 px-4 py-3 text-center text-base font-bold text-white">Get started</Link>
              )}
            </div>
          </nav>
        )}
        </header>
    )
}

export default Header