import { Link, NavLink } from "react-router-dom";
import logo from '../../images/ApplyFlowLogo.png'
function Header(){
    return(
        <>

        <div className="flex gap-8 items-center justify-center">
          <Link to="/" >  
          <img src={logo}alt="ApplyFlow" className="w-44 h-auto"/>
          </Link>

           <nav className="flex items-center gap-8">
             <NavLink to="/"
             className={({isActive}) => isActive? "text-indigo-600 font-semibold" : "text-gray-600 hover:text-indigo-600"}>
              HOME
             </NavLink>

             <NavLink to="/jobs"
             className={({isActive}) => isActive? "text-indigo-600 font-semibold" : "text-gray-600 hover:text-indigo-600"}>
              JOBS
             </NavLink>


           </nav>

           <div className="flex items-center gap-5">
            <NavLink to="/dashboard"
             className={({isActive}) => isActive? "text-indigo-600 font-semibold" : "text-gray-600 hover:text-indigo-600"}>
              MY DASHBOARD
             </NavLink>

            <Link to="/login" className="text-gray-700 hover:text-indigo-500">
            LOGIN
            </Link>

            <Link to="/signup" className="text-gray-700 hover:text-indigo-500">
            GET STARTED
            </Link>

            

           </div>

        </div>
        </>
    )
}

export default Header