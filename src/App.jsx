import { Outlet, useLocation } from "react-router-dom"
import React, {useEffect} from "react"
import Navbar from "./components/Navbar.jsx"
import Footer from "./components/Footer.jsx"
import { ToastContainer } from "react-toastify"

function App() {
  const location = useLocation();

    useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-cream flex flex-col">
      <ToastContainer />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default App