import { Routes, Route } from "react-router"
import "../Styling/index.css"
import PageLayout from "./PageLayout"

function App() {
  return (
    <Routes>
      <Route path="/" element={<PageLayout />}>
        <Route index element={null}/>
        <Route path="*" element={null}/>
      </Route>
    </Routes>
  )
}

export default App
