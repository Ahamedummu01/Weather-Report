import {Routes, Route } from "react-router-dom";
import StudentProvider from "./components/StudentContext";
import Navbar from "./components/Navbar";
import StudentList from "./components/StudentList";
import Favourite from "./components/Favourite";
import "./style.css"

function App(){
  return (
    <StudentProvider>
      <div className="home">
        <Navbar/>
        <div className="navbar">
        <Routes>
            <Route path="/" element={<StudentList/>}/>
            <Route path="/favourites" element={<Favourite/>} />
          </Routes>
        </div>
      </div>
    </StudentProvider>
  )
}
export default App;