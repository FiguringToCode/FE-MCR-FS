import { Children, createContext, useEffect, useState } from "react";
import axios from "axios";

const JobContext = createContext()
export default JobContext



export const JobProvider = ({children}) => {
    const [jobs, setJobs] = useState()
    const [loading, setLoading] = useState(true)
    const [deleteJob, setDeleteJob] = useState(null)
    const [deleteLoad, setDeleteLoad] = useState(false)
    
    const fetchJobs = async () => {
        setLoading(true)
        const response = await axios.get('https://be-mcr-fs.vercel.app/jobs')
        setJobs(response.data)
        setLoading(false)
    }
    useEffect(() => {
        fetchJobs()
    }, [])

    const deleteJobFunction = async (jobId) => {
        try {
            setDeleteLoad(true)
            const response = await axios.delete(`https://be-mcr-fs.vercel.app/jobs/delete/${jobId}`)
            setDeleteJob(response.data)

        } catch (error) {
            console.error('Error deleting lead: ', error)
        } finally {
            setDeleteLoad(false)
        }
    } 

    return (
        <JobContext.Provider 
            value={{jobs, loading, deleteJob, deleteLoad, deleteJobFunction, fetchJobs}}
        >
            {children}
        </JobContext.Provider>
    )
}