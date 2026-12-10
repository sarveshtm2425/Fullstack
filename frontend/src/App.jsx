import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Projects from './pages/projects'
import Tasks from './pages/tasks'
import Dashboard from './pages/dashboard'
import Register from './pages/register'
import Login from './pages/login'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AdminDashboard from './pages/admin/dashboard'
import Details from './pages/admin/details'
import Admin from './pages/admin/Adminlayout'
import Settings from './pages/admin/settings'


function App() {
  
  
  return (
    
    <BrowserRouter>
      <ToastContainer position="top-right" autoClose={3000}/>
      <Routes>
        <Route path="/" element={<Login/>}/>
        <Route path="/projects" element={<Projects/>}/>
        <Route path="/tasks" element={<Tasks/>}/>
        <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/admin" element={<Admin/>}>
          <Route path="dashboard" element={<AdminDashboard/>}/>
          <Route path="details" element={<Details/>}/>
          <Route path="Settings" element={<Settings/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
    
    
  )
}

export default App
