import { useContext } from "react"
import JobContext from "../JobContext"
import { Link } from "react-router-dom"
import { toast } from "react-toastify"


export const Jobs = ({searchTitle, setSearchTitle}) => {
    const {jobs, loading, deleteJobFunction, fetchJobs, deleteLoad } = useContext(JobContext)
    // console.log(jobs)

    const filteredJobs = jobs?.filter(job => searchTitle === undefined ? job : job?.title?.toLowerCase().includes(searchTitle.toLowerCase()) )

    return (
        <>
            <section className="container">
                <form className="d-flex ms-auto my-3 " role="search">
                        <input className="form-control me-2 text-dark" value={searchTitle} onChange={(e) => setSearchTitle(e.target.value)} type="search" placeholder="Search by Job Title ..." aria-label="Search" />
                </form>
                
                <h1>All Jobs</h1>

                <div class="row">
                    {filteredJobs?.length > 0 ? filteredJobs?.map((job, index) => (
                        <div key={index} class="col-sm-12 col-md-6 col-lg-4 my-3 mb-sm-0">
                            <div class="card">
                            <div class="card-body">
                                <h5 class="card-title fs-4">{job?.title}</h5>
                                <p class="card-text mb-2 mt-4"><b>Company name: </b>{job?.companyName}</p>
                                <p class="card-text mb-2"><b>Location: </b>{job?.location}</p>
                                <p class="card-text mb-4"><b>Job Type: </b>{job?.jobType}</p>
                                <Link to={`/jobDetails/${job?._id}`} class="btn btn-primary px-4">See Details</Link>
                                <button onClick={async () => {
                                    await deleteJobFunction(job?._id)
                                    fetchJobs()
                                    toast.success('Job Deleted Successfully')
                                }} disabled={deleteLoad} class="btn btn-danger ms-3 px-5">Delete</button>
                            </div>
                            </div>
                        </div>
                    )) 
                    : 
                    loading ? (<div className="text-center my-5">
                                <div className="spinner-border text-primary" role="status" aria-hidden="true"></div>
                                <p className="mt-2 fw-semibold text-secondary">Loading jobs…</p>
                            </div>) : <div className="text-center text-muted my-5">No Jobs Found</div>}
                </div>

            </section>
        </>
    )
}