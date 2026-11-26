import { BrowserRouter, Route,Routes } from "react-router-dom"
import Login from "../../frontend/src/pages/login.jsx"
import Dashboard from "../../frontend/src/pages/dashboard.jsx"
import Register from "../../frontend/src/pages/register.jsx"
function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/register" element={<Register />} />
    </Routes>
    </BrowserRouter>
  )
}

export default App;