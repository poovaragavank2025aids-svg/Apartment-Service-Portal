import { BrowserRouter, Route,Routes } from "react-router-dom"
import Login from "../../frontend/src/pages/login.jsx"
function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Login />} />
    </Routes>
    </BrowserRouter>
  )
}

export default App;