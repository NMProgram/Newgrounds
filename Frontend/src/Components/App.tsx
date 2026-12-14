import { Routes, Route } from "react-router"
import "../Styling/index.css"
import PageLayout from "./PageLayout"
import HomePage from "./HomePage"

function App() {
  return (
    <Routes>
      <Route path="/" element={<PageLayout />}>
        <Route index element={<HomePage />}/>
        <Route path="*" element={null}/>
      </Route>
    </Routes>
  )
}

export default App
