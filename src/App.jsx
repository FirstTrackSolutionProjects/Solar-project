import { Outlet } from "react-router-dom"
import Navbar from "./components/Navbar.jsx"
import Footer from "./components/Footer.jsx"
import { ToastContainer } from "react-toastify"

function App() {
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