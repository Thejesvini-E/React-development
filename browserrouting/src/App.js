//import logo from './logo.svg';
import './App.css';
import { Route, Routes } from 'react-router-dom';
import Contact from './pages/Contact';
import College from './pages/College';


import Navbar from './component/Navbar';
import CollegeDetails from './pages/CollegeDetails';
import Departments from './pages/Departments';
import Students from './pages/Students';
import Login from './pages/Login';
import React from 'react';


// lazy loading
let Home=React.lazy(()=>import('./pages/Home'));
let About=React.lazy(()=>import('./pages/About'));
function App() {
  return (
    <div className="App">
      <h1>This is my App Component</h1>
      <Navbar/>
      <Routes>
        <Route path='/home' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/college' element={<College/>}/>
        <Route path='collegedetails' element={<CollegeDetails/>}/>
        <Route path='Students' element={<Students/>}/>
        <Route path='Departments' element={<Departments/>}/>
        <Route path='Login' element={<Login/>}/>
        </Routes>
       </div>
      //  </Routes> */}
  
  );
}

export default App;
