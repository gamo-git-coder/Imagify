import React from 'react'
import { assets, testimonialsData } from '../assets/assets'
import { motion } from 'motion/react'

function Testimonial() {
  return (
    <motion.div
    initial={{opacity:0.2 ,y:100}}
    transition={{duration:1}}
    whileInView={{opacity:1,y:0}}
    viewport={{once:true}}
    className='flex flex-col items-center justify-center my-24 py-12 '>
        <h1 className=' text-3xl sm:text-4xl font-semibold mb-2'> customer textimonial    </h1>
        <p className=' text-[#000000] mb-20 '> What our User Are Saying</p>

        <div className='flex flex-warp gap-6'>
          {testimonialsData.map((testimonial,index)=>(
            <div key={index} className='bg-white/20 p-12 rounded-lg shadow-md order w-80 m-auto 
            cursor-pointer hover:scale-[1.02] transition-all'> 
              <div className='flex flex-col items-center '>
                <img className='rounded-full w-14' src={testimonial.image} alt="" />
              <h2 className='text-xl font-semibold mt-3'>{testimonial.name}</h2>
              <p className='text-[#000000] md-4'>{testimonial.role}</p>

              <div className='flex mb-4'>
                {Array(testimonial.stars).fill().map((item,index)=>(
                  <img key={index} src={assets.rating_star} alt="" />
                ))}
              </div>
              <p className='text-sm text-center text-[#2c2c2c]'>{testimonial.text}</p>
              </div>

            </div>
          ))}
        </div>
      
    </motion.div>
  )
}

export default Testimonial
