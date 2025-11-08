import { useContext } from "react"
import { useParams } from "react-router-dom"
import JobContext from "../JobContext"
import { Header } from "../components/Header"

export const JobPost = () => {
    const {jobId} = useParams()
    // console.log(jobId)

    const {jobs, loading} = useContext(JobContext)
    const jobDetail = jobs?.find(job => job._id === jobId)
    // console.log(jobDetail)

    return (
        <>  
            <Header />
            <section className="container my-4">
                <h1>{jobDetail.title}</h1>
                <div className="card my-4">
                    <div className="card-body">
                        <p className="card-text"><b>Company Name: </b>{jobDetail.companyName}</p>
                        <p className="card-text"><b>Location: </b>{jobDetail.location}</p>
                        <p className="card-text"><b>Salary: </b>{jobDetail.salary} LPA</p>
                        <p className="card-text"><b>Job Type: </b>{jobDetail.jobType}</p>
                        <p className="card-text"><b>Job Description: </b>{jobDetail.description}</p>
                        <p className="card-text"><b>Qualifications: </b>
                            <ol>
                                {jobDetail?.qualification?.map(des => <li>{des}</li>)}
                            </ol>
                        </p>
                    </div>
                </div>
            </section>
        </>
    )
}