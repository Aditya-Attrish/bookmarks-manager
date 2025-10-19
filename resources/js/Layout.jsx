import { Outlet } from "react-router-dom"
import Header from "./Components/ui/Header"
import Footer from "./Components/ui/Footer"

function Layout() {
  return (
    <div>
      <Header />
      <main className="min-vh-100">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default Layout