import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Blog from './pages/Blog.jsx'
import Contact from './pages/Contact.jsx'
import Apply from './pages/Apply.jsx'
import Terms from './pages/Terms.jsx'
import RefundCancellation from './pages/RefundCancellation.jsx'
import PrivacyPolicy from './pages/PrivacyPolicy.jsx'
import Career from './pages/Career.jsx'
import './index.css'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'blog', element: <Blog /> },
      { path: 'contact', element: <Contact /> },
      { path: 'apply', element: <Apply /> },
      { path: 'terms', element: <Terms /> },
      { path: 'refund-cancellation', element: <RefundCancellation /> },
      { path: 'privacy-policy', element: <PrivacyPolicy /> },
      {path:'career', element:<Career/>}
    ],
  },
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)