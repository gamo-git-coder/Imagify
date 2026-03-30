import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { motion } from 'motion/react'
import { Appcontext } from '../context/Appcontext'

function Result() {
const [image,setimage]=useState(assets.sample_img_1)
const [imageloading,setImageloading]=useState(true)
const [loading,setloading]=useState(false)
const [input,setinput]=useState('')

const { generateImage } =useContext(Appcontext)

const OnSubmit=async (e)=>{
  e.preventDefault()
  setloading(true)

  if(input){
    const image = await generateImage(input)
    if(image){
      setImageloading(true)
      setimage(image)
    }
  }
}

  return (
      <motion.form 
        initial={{opacity:0.2 ,y:100}}
        transition={{duration:1}}
        whileInView={{opacity:1,y:0}}
        viewport={{once:true}}
        onSubmit={OnSubmit} className='flex flex-col items-center min-h-[90vh] justify-center'>
        <div>
          <div className='relative'>
            <img src={image} alt="" className='max-w-sm rounded'/>
            <span className={`absolute bottom-0 left-0 h-1 bg-[#0f7ffe] 
              ${loading?`w-full transition-all duration-[10s]` : `w-0`}`}/>
          </div>
          <p className={!loading? 'hidden':''}>Loading....</p>
        </div>
        {!imageloading &&
        <div className='flex w-full max-w-xl bg-[#636363]
         text-white text-sm p-0.5 mt-10 rounded-full'>
          <input onChange={ x=> setinput(x.target.value)}  value={input}
          type="text" placeholder='Describe  what  you  want  togenerate'
           className='flex-1 bg-transparent outline-none ml-8 max-sm:w-20  placeholder-color' />
          <button type='submit'className='bg-[#000000] px-10 sm:px-16 py-3 rounded-full'> Generate </button>
        </div>
        }

        {imageloading &&
        <div className='flex flex-wrap gap-4 justify-center 
        text-white text-sm p-0.5 mt-10 rounded-full'>
          <p onClick={()=>{setImageloading(false)}}
          className='bg-transparen border border-[#4d4d4d]
           text-black px-8 py-3 rounded-full cursor-pointer'>Generate Another</p>
          <a href={image} download className='bg-[#000000]  px-8 py-3 rounded-full cursor-pointer'>Download</a>
        </div>}
      </motion.form>
  )
}

export default Result
