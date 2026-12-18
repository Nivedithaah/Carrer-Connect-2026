
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import API from '../Services/apiServices'

// Fetch jobs from API
export const fetchJobs = createAsyncThunk(
    'jobs/fetchJobs',
    async () => {
        const response = await API.get('/remote-jobs?search=react')
        return response.data.jobs
    }
)

const jobSlice = createSlice({
    name: 'jobs',

    initialState: {
        jobs: [],
        savedJobs: [],
        applications:[],
        loading: false,
        error: null
    },

    reducers: {

        // Save a job
        saveJob: (state, action) => {
            const existingJob = state.savedJobs.find(
                (job) => job.id === action.payload.id
            )

            if (!existingJob) {
                state.savedJobs.push(action.payload)
            }
        },
        submitApplication: (state, action) => {
    state.applications.push(action.payload)
},

        // Remove a saved job
        removeSavedJob: (state, action) => {
            state.savedJobs = state.savedJobs.filter(
                (job) => job.id !== action.payload
            )
        }

    },

    extraReducers: (builder) => {
        builder

            .addCase(fetchJobs.pending, (state) => {
                state.loading = true
                state.error = null
            })

            .addCase(fetchJobs.fulfilled, (state, action) => {
                state.loading = false
                state.jobs = action.payload
            })

            .addCase(fetchJobs.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message || 'Failed to fetch jobs'
            })

    }
})

// Export actions
export const {saveJob,removeSavedJob,submitApplication} = jobSlice.actions

export default jobSlice.reducer
