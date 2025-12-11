// src/App.jsx
import './App.css'
import Todo from './components/Todo'
import Search from './components/Search'
import NavBar from './components/NavBar'
import { Routes, Route, useLocation } from 'react-router-dom'
import PublicRoute from './components/PublicRoute'
import Login from './components/Login'
import PrivateRoute from './components/PrivateRoute'
import Signup from './components/Signup'

function App() {
  const location = useLocation();

  // hide navbar on login or signup route
  const hideNavBar = location.pathname === "/login" || location.pathname === "/signup";

  return (
    <>
      {!hideNavBar && <NavBar />} 
      <div>
        <Routes>
          <Route element={<PublicRoute />}>
            <Route path="/login" element={<Login />} />
            <Route path='/signup' element={<Signup/>}/>
          </Route>
          <Route element={<PrivateRoute/>}>
            <Route path="/todo" element={<Todo />} />
            <Route path="/search" element={<Search />} />
          </Route>
        </Routes>
      </div>
    </>
  )
}

export default App
