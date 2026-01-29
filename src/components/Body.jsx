import React from 'react'
import BlinkingText from '../animation/BlinkingText';

export default function Body() {
  return (
    <section>
        <div className='absolute left-0 w-full h-[400px] bg-black'>
            <h1 className='text-white text-xs font-bold text-center pt-8 tracking-wide'>TRUSTED BY LEADING SPACE AND DEFENSE PROGRAMS</h1>
            <div className='flex justify-between items-center space-x-16 pt-8 h-72 mx-32'>
                <img className='w-24 h-20' src="https://cdn.prod.website-files.com/68f63cda624e53d40fdb3bf5/68fa31cd5a77ee6cf10d08f5_logo_02.png" alt="" />
                <img className='w-24 h-20' src="https://cdn.prod.website-files.com/68f63cda624e53d40fdb3bf5/69304d1a9b603b9e95c90a37_Air_Force_Research_Laboratory-effectapp.png" alt="" />
                <img className='w-24 h-20' src="https://cdn.prod.website-files.com/68f63cda624e53d40fdb3bf5/68fa31cd77bcf1699155a88a_logo_04.png" alt="" />
                <img className='w-24 h-20' src="https://cdn.prod.website-files.com/68f63cda624e53d40fdb3bf5/69278918fad4023ddab3534b_e6d8c92917713b4a8909104872a2ce6a_MDA_Logo-effectapp-p-2000.png" alt="" />
                <img className='w-24 h-20' src="https://cdn.prod.website-files.com/68f63cda624e53d40fdb3bf5/68fa31cdf883b5f28b37a403_logo_06.png" alt="" />
            </div> 
        </div>
        <div className='flex items-center justify-center gap-64 text-white absolute text-xs font-bol mt-[350px] w-full h-16'>
          <div className='flex flex-col items-center justify-center bg-zinc-900 w-32 h-10'>
            <p className='text-sky-400 font-bold'>LATEST NEWS</p>
          </div>
            <div className='flex items-center justify-center gap-5'>
              <h1 className='text-zinc-300'>10/5/2025</h1>
              <p>Techcrunch: Auriga Space raises additional $6M to shoot rockets off an electromagnetic launch track</p>
              <h2>:<span className='ml-2 text-white'>[read more]</span></h2>
            </div>
            <div className='flex items-center justify-center gap-5 bg-zinc-900 w-32 h-10 crosshair-blink'>
              <div className=' text-blue-400'><BlinkingText text=":" /></div>
              <p className='blink-text'>SEE ALL NEWS</p>
            </div>
        </div>
    </section>
          
          
  )
}
