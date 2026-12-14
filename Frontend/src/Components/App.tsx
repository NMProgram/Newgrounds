import { Routes, Route } from "react-router"
import "../Styling/index.css"

function App() {
  return (
    <Routes>
      <Route path="/">
        <Route index element={null}/>
        <Route path="*" element={null}/>
      </Route>
    </Routes>
  )
}

export default App
