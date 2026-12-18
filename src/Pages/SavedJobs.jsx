
import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { removeSavedJob } from '../redux/jobSlice'

function SavedJobs() {

    const savedJobs = useSelector((state) => state.jobs.savedJobs)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    return (
        <div className="container mx-auto mt-16 px-6">

            <h1 className="text-3xl font-bold text-pink-950 text-center">
                My Saved Jobs
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">

                {savedJobs.length === 0 ? (
                    <p className="col-span-full text-center text-gray-600">
                        No saved jobs yet!
                    </p>
                ) : (
                    savedJobs.map((job) => (

                        <div key={job.id} className="bg-white p-8 rounded-xl shadow-md">

                            <h2 className="text-2xl font-bold text-pink-950">
                                {job.title}
                            </h2>

                            <p className="mt-3 font-semibold">
                                {job.company_name}
                            </p>

                            <p className="mt-2 text-gray-600">
                                {job.candidate_required_location}
                            </p>

                            <p className="mt-2 text-gray-600">
                                {job.job_type}
                            </p>

                            <div className="flex flex-wrap gap-3 mt-6">

                                <button
                                    onClick={() => navigate(`/apply/${job.id}`)}
                                    className="bg-violet-600 text-white px-4 py-2 rounded-lg">
                                    Apply Now
                                </button>

                                <button
                                    onClick={() => dispatch(removeSavedJob(job.id))}
                                    className="bg-pink-600 text-white px-4 py-2 rounded-lg">
                                    Remove
                                </button>

                            </div>

                        </div>
                    ))
                )}

            </div>
        </div>
    )
}

export default SavedJobs
