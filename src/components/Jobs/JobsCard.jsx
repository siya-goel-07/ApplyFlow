import { Link } from "react-router-dom";

function JobsCard({job}){
    return(
       <>
        <div className="border rounded-xl p-5">
            <h2 className="text-xl font-semibold"> {job.title}
            </h2> 

            <p>{job.company}</p>
            <p>{job.location}</p>

            <Link to={`/jobs/${job.id}`} className="inline-block mt-4 text-indigo-600 font-semibold ">
            VIEW DETAILS
            </Link>

        </div>
       </>
    )
}

export default JobsCard