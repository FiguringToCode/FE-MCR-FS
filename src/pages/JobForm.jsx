import axios from "axios"
import { useContext } from "react"
import { useForm } from "react-hook-form"
import { toast } from "react-toastify"
import JobContext from "../JobContext"
import { Header } from "../components/Header"

export const JobForm = () => {
    const {fetchJobs} = useContext(JobContext)
    const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm()

    const onSubmit = async (data) => {
        try {
            const response = await axios.post('https://be-mcr-fs.vercel.app/jobs', data,
                {
                    headers: {
                        'Content-Type': 'application/json'
                    }
                })
                if(response.status === 201){
                    await fetchJobs()
                    reset()
                    toast.success('Job Added Successfully')
                }
            
        } catch (error) {
            toast.error('Error Submitting Job Details ')
            console.error(error.message)
        }
    }

    return (
        <>
            <Header />
            <section className="container">
                <h1 className="my-3">Post a Job</h1>
                <form className="py-3" onSubmit={handleSubmit(onSubmit)}>

                    <div className="mb-4">
                        <label className="form-label fw-normal fs-5">Job Title: </label><br />
                        <input className="form-control" {...register('title', {required: true, minLength: 5})} id="title" type="text" name="title" placeholder="Enter Job Title" />
                        {errors.title && <p className="text-danger">Job title is required</p>}
                    </div>

                    <div className="mb-4">
                        <label className="form-label fw-normal fs-5">Company Name: </label><br />
                        <input className="form-control" {...register('companyName', {required: true, minLength: 5})} id="companyName" type="text" name="companyName" placeholder="Enter Company Name" />
                        {errors.companyName && <p className="text-danger">Company name is required</p>}
                    </div>

                    <div className="mb-4">
                        <label className="form-label fw-normal fs-5">Location: </label><br />
                        <input className="form-control" {...register('location', {required: true, minLength: 5})} id="location" type="text" name="location" placeholder="Enter Company Location" />
                        {errors.location && <p className="text-danger">Company location is required</p>}
                    </div>

                    <div className="mb-4">
                        <label className="form-label fw-normal fs-5">Salary: </label><br />
                        <input className="form-control" {...register('salary', {required: true, minLength: 5})} id="salary" type="number" name="salary" placeholder="Enter Salary" />
                        {errors.salary && <p className="text-danger">Salary is required</p>}
                    </div>

                    <div className="mb-4">
                        <label className="form-label fw-normal fs-5">Job Type: </label><br />
                        <select className="form-control" {...register('jobType', {required: true})} id="jobType" name="jobType">
                            <option value="">Select Job Type</option>
                            <option value="Full-time (On-site)">Full-time (On-site)</option>
                            <option value="Part-time (On-site)">Part-time (On-site)</option>
                            <option value="Full-time (Remote)">Full-time (Remote)</option>
                            <option value="Part-time (Remote)">Part-time (Remote)</option>
                        </select>
                        {errors.jobType && <p className="text-danger">Select atleast one job role</p>}
                    </div>

                    <div className="mb-4">
                        <label className="form-label fw-normal fs-5">Job Description: </label><br />
                        <input className="form-control" {...register('description', {required: true, minLength: 10})} id="description" type="text" name="description" placeholder="Enter Job Description" />
                        {errors.description && <p className="text-danger">Description is required</p>}
                    </div>

                    <div className="mb-4">
                        <label className="form-label fw-normal fs-5">Job Qualification: </label><br />
                        <input className="form-control" {...register('qualification', {required: true, minLength: 10})} id="qualification" type="text" name="qualification" placeholder="Enter Job Qualification" />
                        {errors.qualification && <p className="text-danger">Qualification is required</p>}
                    </div>

                    <div className="py-3">
                        <input className="btn btn-outline-primary" type="submit" disabled={isSubmitting} value={isSubmitting ? 'Posting...' : 'Post Job'} />
                    </div>

                </form>
            </section>
        </>
    )
}