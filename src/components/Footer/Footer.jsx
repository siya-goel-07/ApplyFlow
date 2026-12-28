import { Link  } from "react-router-dom";
import logo from '../../images/ApplyFlowLogo.png'

function Footer(){
    return(
        <footer className="bg-gray-100 px-12 py-8">
        <h1 className="text-center"> Your career journey , organized</h1>
        <div className="flex justify-between gap-8">

            <img src={logo} alt="ApplyFlow" className="w-44 h-auto"/>

            <div className="flex justify-between gap-8" >
                <Link to="/" className="text-gray-600 hover:text-indigo-600">
                   HOME
                </Link>

                <Link to="/jobs" className="text-gray-600 hover:text-indigo-600">
                   JOBS
                </Link>

                <Link to="/about" className="text-gray-600 hover:text-indigo-600">
                   ABOUT
                </Link>

            </div>

            
            <div className="flex justify-between gap-8" >
                <a  href="https://github.com/siya-goel-07" target="_blank" rel="noopener noreferrer"className="text-gray-600 hover:text-indigo-600">
                   GITHUB
                </a>

                <a href="https://www.linkedin.com/uas/login-submit?_l=en_US" target="_blank" rel="noopener noreferrer"className="text-gray-600 hover:text-indigo-600">
                   LINKEDIN
                </a>

            </div>

            

        </div>
        <p className="text-center"> © 2026 ApplyFlow . All rights reserved.</p>
        </footer>
    )
}

export default Footer;