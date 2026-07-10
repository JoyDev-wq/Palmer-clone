import React from 'react'
import Home from './pages/Home'
import LocomotiveScroll from 'locomotive-scroll';

const App = () => {
  const scroll = new LocomotiveScroll({
    el: document.querySelector(".homepage"),
    lerp: true,
    smooth: true
  })

  return (
    <div className='home-page'>
      <Home/>
    </div>
  )
}

export default App
