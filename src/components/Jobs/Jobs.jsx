import JobsCard from './JobsCard'
import jobs from './jobData'
function Jobs(){

    
    return(
        <>
        <h1 className="text-3xl font-bold mb-6"> Explore opportunities</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {
                jobs.map((job) => (
                    <JobsCard key={job.id} job={job}/>
                ))
            }

        </div>
        </>
    )
}

export default Jobs;
