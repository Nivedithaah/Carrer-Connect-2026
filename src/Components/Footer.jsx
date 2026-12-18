
import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-violet-200 text-pink-950  p-10">

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">

        <div>
          <h2 className="text-3xl font-bold pangolin-regular">
            Career Connect.
          </h2>
          <p className="mt-3 text-sm">
            Find opportunities. Build your future.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-3">Quick Links</h3>
          <div className="flex flex-col gap-2">
            <Link to="/">Home</Link>
            <Link to="/savedjobs">Saved Jobs</Link>
            <Link to="/applications">My Applications</Link>
          </div>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-3">About</h3>
          <p className="text-sm">
            Career Connect helps job seekers explore opportunities
            and manage their job applications.
          </p>
        </div>

      </div>

      <hr className="border-violet-400 my-8" />

      <p className="text-center text-sm">
        © 2026 Career Connect. All rights reserved.
      </p>

    </footer>
  )
}

export default Footer
