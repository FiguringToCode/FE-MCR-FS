import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import 'react-toastify/dist/ReactToastify.css'
import { ToastContainer } from 'react-toastify'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { JobPost } from './pages/JobPost.jsx'
import { JobForm } from './pages/JobForm.jsx'
import { JobProvider } from './JobContext.jsx'


const router = createBrowserRouter([
  {
    path: "/",
    element: <App />
  },
  {
    path: "/jobDetails/:jobId",
    element: <JobPost />
  },
  {
    path: "/jobForm",
    element: <JobForm />
  }
])


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <JobProvider>
      <RouterProvider router={router} />
      <ToastContainer />
    </JobProvider>
  </StrictMode>,
)
