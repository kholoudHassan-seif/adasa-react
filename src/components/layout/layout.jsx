import React from 'react'
import { Outlet } from 'react-router'
import Navbar from '../navbar/navbar'
export default function layout() {
  return (
    <div>
        <Navbar/>
        <Outlet/>
    </div>
  )
}
