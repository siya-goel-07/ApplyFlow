import { Link  } from "react-router-dom";
import logo from '../../images/ApplyFlowLogo.png'

function Footer(){
    return(
        <footer className="mt-auto border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <img src={logo} alt="ApplyFlow" className="h-10 w-auto"/>
            <div className="flex flex-wrap gap-x-6 gap-y-3">
                <Link to="/" className="text-sm font-bold text-slate-500 hover:text-indigo-600">Home</Link>
                <Link to="/jobs" className="text-sm font-bold text-slate-500 hover:text-indigo-600">Jobs</Link>
                <Link to="/dashboard" className="text-sm font-bold text-slate-500 hover:text-indigo-600">Dashboard</Link>
            </div>
            <div className="flex gap-5">
                <a href="https://github.com/siya-goel-07" target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-slate-500 hover:text-indigo-600">GitHub</a>
                <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-slate-500 hover:text-indigo-600">LinkedIn</a>
            </div>
          </div>
          <p className="mt-7 border-t border-slate-100 pt-6 text-sm text-slate-400">© 2026 ApplyFlow. All rights reserved.</p>
        </div>
        </footer>
    )
}

export default Footer;