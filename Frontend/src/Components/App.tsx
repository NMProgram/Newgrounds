import { Routes, Route } from "react-router"
import "../Styling/index.css"
import PageLayout from "./PageLayout"
import HomePage from "./HomePage"
import NotFoundPage from "./NotFoundPage"
import RegisterPage from "./RegisterPage"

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
