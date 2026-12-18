
import React from 'react'
import { useSelector } from 'react-redux'

function Application() {

    // Get submitted applications from Redux
    const applications = useSelector((state) => state.jobs.applications)

    return (
        <div className="min-h-screen bg-violet-50 p-10">

            <h1 className="text-3xl font-bold text-pink-950 text-center mb-10">
                My Applications
            </h1>

            {applications.length === 0 ? (

                <p className="text-center text-gray-600 text-lg">
                    You haven't applied for any jobs yet!
                </p>

            ) : (

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {applications.map((application, index) => (

                        <div
                            key={index}
                            className="bg-white p-6 rounded-xl shadow-md"
                        >

                            <h2 className="text-xl font-bold text-violet-800">
                                {application.jobTitle}
                            </h2>

                            <p className="mt-2 font-semibold">
                                {application.companyName}
                            </p>

                            <hr className="my-4" />

                            <p>
                                <strong>Applicant:</strong> {application.applicantName}
                            </p>

                            <p>
                                <strong>Email:</strong> {application.email}
                            </p>

                            <p>
                                <strong>Phone:</strong> {application.phone}
                            </p>

                        </div>

                    ))}

                </div>

            )}

        </div>
    )
}

export default Application
