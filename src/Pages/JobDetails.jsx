
import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

function JobDetails() {

    const { id } = useParams()
    const navigate = useNavigate()

    const job = useSelector((state) =>
        state.jobs.jobs.find((job) => String(job.id) === id)
    )

    if (!job) {
        return (
            <h2 className="text-center mt-20 text-xl font-bold">
                Job not found!
            </h2>
        )
    }

    return (
        <div className="min-h-screen bg-violet-50 p-10">

            <div className="max-w-3xl mx-auto bg-white p-10 rounded-2xl shadow-lg">

                <h1 className="text-3xl font-bold text-pink-950">
                    {job.title}
                </h1>

                <h2 className="text-xl font-semibold text-violet-700 mt-3">
                    {job.company_name}
                </h2>

                <div className="mt-6 space-y-3 text-gray-700">

                    <p>
                        <strong>Location:</strong> {job.candidate_required_location}
                    </p>

                    <p>
                        <strong>Job Type:</strong> {job.job_type}
                    </p>

                    <p>
                        <strong>Salary:</strong> {job.salary || 'Not specified'}
                    </p>

                    <p>
                        <strong>Category:</strong> {job.category}
                    </p>

                </div>

                <hr className="my-6" />

                <h2 className="text-2xl font-bold text-pink-950 mb-4">
                    Job Description
                </h2>

                <p className="text-gray-700 leading-7 whitespace-pre-line">
                    {job.description?.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ') || 'No description available.'}
                </p>

                <button
                    onClick={() => navigate(`/apply/${job.id}`)}
                    className="mt-8 bg-violet-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-violet-700"
                >
                    Apply Now
                </button>

            </div>

        </div>
    )
}

export default JobDetails
