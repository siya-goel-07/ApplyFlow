import { useContext } from "react";
import ApplicationContext from "../Context/ApplicationContext";

function Dashboard(){
    const {applications} = useContext(ApplicationContext)
    return(
        <>
        <div>
            <h1> MY APPLICATIONS</h1>
            {applications.length ===0 ? (<p> YOU HAVEN'T APPLIED YET</p>) : (
                <div>
                    {applications.map((job) => 
                    (
                       <div key="{job.id}">
                         <h2> {job.title}</h2>
                         <p> {job.company}</p>
                         <p> {job.location}</p> 
                         <p> Status : {job.status || 'app'}</p>
                        </div>
                    ))}
                </div>
            ) }
        </div>
        </>
    )
}

export default Dashboard