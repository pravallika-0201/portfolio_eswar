import React from 'react'
import Navbar from './navbar'
import {BrowserRouter,Route,Switch} from 'react-router-dom';
const ReactRouter = () => {
  return (
    <div>
      <BrowserRouter>
      <Navbar/>
      
      </BrowserRouter>
    </div>
  )
}

export default ReactRouter
