import { useParams } from "react-router-dom";
import jobs from '../Jobs/jobData'
import { useContext } from "react";
import ApplicationContext from '../Context/ApplicationContext'
function JobDetails(){

    const {id} = useParams();
    const job = jobs.find((job) => job.id ===Number(id))
    const {applications , setapplications} = useContext(ApplicationContext)

    if(!job){
        return <h1>JOb Not Found</h1>
    }
    const hasApplied = applications.some(
        (application) => application.id === Number(id)
    )
    const handleApply = () =>{
        if(hasApplied) return 
        setapplications((prev) => [
            ...prev , 
            {
                ...job ,
                status:'Applied'

        }])
    }
    return(
        <>
         <div className="p-8">
            <h1 className="text-3xl font-bold">{job.title}</h1>

            <p className="mt-3">{job.company}</p>
            <p>{job.location}</p>
            <p>{job.type}</p>
            <p>{job.stipend}</p>

            <h2 className="text-xl font-semibold mt-6">
                Job Description
            </h2>

            <p className="mt-2">{job.description}</p>
            <button onClick={handleApply} disabled={hasApplied}
            className="mt-6 bg-indigo-600 text-white px-6 py-2 rounded-lg">
                {hasApplied? 'Already Applied' :'APPLY NOW'}
            </button>
            
        </div>
        </>
    )
}

export default JobDetails;