
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchJobs } from '../redux/jobSlice'
import JobCard from '../Components/JobCard'

function Home() {

  const dispatch = useDispatch()

  const { jobs, loading, error } = useSelector(
    (state) => state.jobs
  )

  const [search, setSearch] = useState('')
  const [location, setLocation] = useState('')

  // Fetch jobs when page loads
  useEffect(() => {
    dispatch(fetchJobs())
  }, [dispatch])

  // Search jobs by title and location
  const filteredJobs = jobs.filter((job) => {

    const titleMatch = job.title
      ?.toLowerCase()
      .includes(search.toLowerCase())

    const locationMatch = job.candidate_required_location
      ?.toLowerCase()
      .includes(location.toLowerCase())

    return titleMatch && locationMatch
  })

  const categories = [
    { name: 'Web Development', count: 'Explore Jobs' },
    { name: 'UI/UX Design', count: 'Explore Jobs' },
    { name: 'Data Science', count: 'Explore Jobs' },
    { name: 'Digital Marketing', count: 'Explore Jobs' }
  ]

  return (
    <div className="min-h-screen bg-violet-50">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-violet-200 via-pink-100 to-blue-100 py-24 px-6 text-center">

        <h1 className="text-4xl md:text-6xl font-bold text-pink-950">
          Welcome to Career Connect!
        </h1>

        <p className="text-lg md:text-xl mt-5 text-gray-700">
          Find your dream job and build your future with us.
        </p>

        <h2 className="text-3xl font-bold text-violet-800 mt-8">
          Find Your Dream Job
        </h2>

        <p className="mt-3 text-gray-600">
          Discover opportunities that match your skills and passion.
        </p>

      </section>

      {/* Search Section */}
      <section className="container mx-auto px-6 -mt-8 relative">

        <div className="bg-white shadow-lg rounded-2xl p-6 flex flex-col md:flex-row gap-4">

          <input
            type="text"
            placeholder="Search for your Job"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 border border-violet-200 p-4 rounded-lg outline-none focus:ring-2 focus:ring-violet-400"
          />

          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="flex-1 border border-violet-200 p-4 rounded-lg outline-none focus:ring-2 focus:ring-violet-400"
          />

          <button
            onClick={() => {
              document.getElementById('latest-jobs')?.scrollIntoView({
                behavior: 'smooth'
              })
            }}
            className="bg-violet-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-violet-700"
          >
            Search Jobs
          </button>

        </div>

      </section>

      {/* Popular Categories */}
      <section className="container mx-auto px-6 mt-20">

        <h2 className="text-3xl font-bold text-pink-950 text-center">
          Popular Job Categories
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-10">

          {categories.map((category, index) => (

            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-md text-center hover:shadow-xl transition"
            >

              <h3 className="text-xl font-bold text-violet-800">
                {category.name}
              </h3>

              <p className="mt-3 text-gray-500">
                {category.count}
              </p>

            </div>

          ))}

        </div>

      </section>

      {/* Latest Jobs */}
      <section
        id="latest-jobs"
        className="container mx-auto px-6 mt-20 pb-20"
      >

        <h2 className="text-3xl font-bold text-pink-950 text-center">
          Latest Job Opportunities
        </h2>

        <p className="text-center text-gray-600 mt-3">
          Explore available remote job opportunities.
        </p>

        {loading && (
          <p className="text-center mt-10 text-violet-700">
            Loading jobs...
          </p>
        )}

        {error && (
          <p className="text-center mt-10 text-red-600">
            {error}
          </p>
        )}

        {!loading && !error && filteredJobs.length === 0 && (
          <p className="text-center mt-10 text-gray-600">
            No jobs found!
          </p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">

          {!loading && !error && filteredJobs.map((job) => (

            <JobCard key={job.id} job={job} />

          ))}

        </div>

      </section>

    </div>
  )
}

export default Home
