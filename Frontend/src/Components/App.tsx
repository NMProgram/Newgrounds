import { Routes, Route } from "react-router"
import "../Styling/index.css"
import PageLayout from "./Pages/PageLayout"
import HomePage from "./Pages/HomePage"
import NotFoundPage from "./Pages/NotFoundPage"
import RegisterPage from "./Pages/RegisterPage"

function App() {
  return (
    <Routes>
      <Route path="/" element={<PageLayout />}>
        <Route index element={<HomePage />} />
        <Route path="signup" element={<RegisterPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
