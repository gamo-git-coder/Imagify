import React from 'react'
import Header from '../component/Header.jsx'
import Steps from '../component/Steps.jsx'
import Description from '../component/Description.jsx'
import Testimonial from '../component/Testimonial.jsx'
import GenerateBtn from '../component/GenerateBtn.jsx'

function Home() {
  return (
    <div className=''>
      <Header/>
      <Steps/>
      <Description/>
      <Testimonial/>
      <GenerateBtn/>
    </div>
  )
}

export default Home
