
import React from 'react'
import { useDispatch } from 'react-redux'
import { saveJob } from '../redux/jobSlice'
import { useNavigate } from 'react-router-dom'

function JobCard({ job }) {

    const dispatch = useDispatch()
    const navigate = useNavigate()

    return (
        <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition">

            <h3 className="text-2xl font-bold text-pink-950">
                {job.title}
            </h3>

            <p className="mt-3 font-semibold">
                {job.company_name}
            </p>

            <p className="mt-2 text-gray-600">
                {job.candidate_required_location}
            </p>

            <p className="mt-2 text-gray-600">
                {job.job_type}
            </p>

            <p className="mt-2 font-medium text-violet-700">
                {job.salary || 'Salary not specified'}
            </p>

            <div className="flex justify-center items-center flex-wrap gap-3 mt-6">

                <button
                    onClick={() => dispatch(saveJob(job))}
                    className="bg-pink-500 text-white px-5 py-2 rounded-lg hover:bg-pink-700"
                >
                    Save Job
                </button>

                <button
                    onClick={() => navigate(`/apply/${job.id}`)}
                    className="bg-violet-600 text-white px-5 py-2 rounded-lg hover:bg-violet-700"
                >
                    Apply Now
                </button>
                <button
    onClick={() => navigate(`/job/${job.id}`)}
    className="bg-pink-600 text-white px-5 py-2 rounded-lg  hover:bg-pink-700"
>
    View Details
</button>

            </div>

        </div>
    )
}

export default JobCard
