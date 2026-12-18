
import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { submitApplication } from '../redux/jobSlice'

function ApplyJob() {

    const { id } = useParams()

    const dispatch = useDispatch()

    const jobs = useSelector((state) => state.jobs.jobs)
    const savedJobs = useSelector((state) => state.jobs.savedJobs)

    // Find job from jobs or saved jobs
    const job =
        jobs.find((job) => String(job.id) === id) ||
        savedJobs.find((job) => String(job.id) === id)

const applications = useSelector(
    (state) => state.jobs.applications
)

console.log("Submitted Applications:", applications)


    // Form states
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')

    // Submit application
    const handleSubmit = (e) => {

        e.preventDefault()

        const application = {
            jobId: job.id,
            jobTitle: job.title,
            companyName: job.company_name,
            applicantName: name,
            email: email,
            phone: phone
        }

        dispatch(submitApplication(application))

        alert('Application submitted successfully!')

        setName('')
        setEmail('')
        setPhone('')
    }

    if (!job) {
        return (
            <h2 className="text-center mt-20">
                Job not found!
            </h2>
        )
    }

    return (
        <div className="container mx-auto mt-16 max-w-2xl bg-violet-200 p-10 rounded-xl">

            <h1 className="text-3xl font-bold text-pink-950 text-center">
                Apply for Job
            </h1>

            {/* Job Details */}
            <div className="mt-6">

                <h2 className="text-xl font-semibold">
                    {job.title}
                </h2>

                <p>{job.company_name}</p>

                <p>{job.candidate_required_location}</p>

                <p>{job.salary || 'Salary not specified'}</p>

            </div>

            {/* Application Form */}
            <form
                onSubmit={handleSubmit}
                className="mt-8 flex flex-col gap-5"
            >

                <input
                    type="text"
                    placeholder="Your Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="p-3 rounded-lg border"
                />

                <input
                    type="email"
                    placeholder="Your Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="p-3 rounded-lg border"
                />

                <input
                    type="tel"
                    placeholder="Phone Number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="p-3 rounded-lg border"
                />

                <button
                    type="submit"
                    className="bg-violet-600 text-white p-3 rounded-lg font-bold hover:bg-violet-700"
                >
                    Submit Application
                </button>

            </form>

        </div>
    )
}

export default ApplyJob
