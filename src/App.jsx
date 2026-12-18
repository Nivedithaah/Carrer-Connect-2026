
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './Components/Header'
import Home from './Pages/Home'
import SavedJobs from './Pages/SavedJobs'
import ApplyJob from './Pages/ApplyJob'
import Application from './Pages/Application'
import JobDetails from './Pages/JobDetails'
import Footer from './Components/Footer'

function App() {

  return (
   <>
   <Header/>
   <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/savedjobs' element={<SavedJobs/>}/>
    <Route path='/apply/:id' element={<ApplyJob/>} />
    <Route path='/applications' element={<Application />} />
    <Route path='/job/:id' element={<JobDetails />} />
   </Routes>
   <Footer/>
   
   </>
  )
}

export default App
