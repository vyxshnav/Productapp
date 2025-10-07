import Login from "./components/Login"
import Navbar from "./components/Navbar"
import Add from "./components/Add"
import Home from "./components/Home"
import { Routes, Route } from "react-router-dom"
import PrivateRoutes from "./components/PrivateRoutes"
import Learnmore from "./components/Learnmore"

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route element={<PrivateRoutes />}>
          <Route path="/addpro" element={<Add />} />
        </Route>
        <Route path="/learn" element={<Learnmore />} />
      </Routes>
    </div>
  )
}

export default App
