import React from 'react'
import HeroTitle from '../animation/HeroTitle'
import BlinkingText from '../animation/BlinkingText';



export default function Head() {
  return (
    <section>
    <div className='z-40'>
        <div className="bg-black W-full h-72 flex items-center justify-center text-white -mt-10 sticky top-0 z-40">
        <div><HeroTitle/></div>
      </div>
      <div className="w-full h-96 bg-black flex items-center justify-center z-40"></div>
      <div className="w-full h-36 bg-black flex items-center justify-center gap-60 z-40">
        <div className="text-white text-start text-2xl font-bold leading-snug z-40">
            <h1>POWER THE FUTURE OF</h1>
            <p>PROPULSION FOR <span className='text-blue-500'> SPACE AND DEFENSE.</span></p>
        </div>
        <div className="text-white text-start text-xs space-y-4 z-40">
            <p className='mt-7'>ELECTROMAGNETIC LAUNCH TECHONOLGY THAT MEETS <br /> THE TOUGHEST MISSIONS ON EART AND BEYUND.</p>
        </div>
        <div className="text-white mt-7  text-start flex gap-3 bg-zinc-800 pl-7 pr-5 pt-2 pb-2 z-40">
          <div  className=' text-blue-400 '><BlinkingText text=":" /></div>
            <div className='crosshair-blink'><p className='blink-text'>SEE OUR PRODUCTS</p></div>
        </div>
      </div>
    </div>
    </section>
  )
}
