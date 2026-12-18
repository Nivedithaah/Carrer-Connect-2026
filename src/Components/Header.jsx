
import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Header() {

  const navigate = useNavigate()

  const goToLatestJobs = () => {
    navigate('/')

    setTimeout(() => {
      document.getElementById('latest-jobs')?.scrollIntoView({
        behavior: 'smooth'
      })
    }, 100)
  }

  return (
    <div className='bg-violet-200'>
      <div className='p-10 bg-violet-100 text-pink-950 flex justify-evenly items-center font-semibold'>

        <h1 className='font-bold text-4xl pangolin-regular'>
          Career Connect.
        </h1>

        <Link to='/'>Home</Link>

        <button onClick={goToLatestJobs}>
          Latest Jobs
        </button>

        <Link to='/applications'>My Applications</Link>

        <Link to='/savedjobs'>Saved Jobs</Link>

      </div>

      <hr />
    </div>
  )
}

export default Header
