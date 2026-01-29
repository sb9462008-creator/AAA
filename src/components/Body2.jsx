import React from 'react'
import BlinkingText from '../animation/BlinkingText';

export default function Body2() {
  return (
    <section className="w-full h-full">
        <div className="w-full h-[1050px] bg-zinc-900 text-white flex items-center pt-20 text-[12px] font-bold justify-between px-20">
         <div className='text-2xl mb-10 -ml-10 sticky top-20'>
            <p>ELEECTROMAGNETIC LAUNCH, BUILT <br /> FOR THE MOST CRITCAL MISSIONS</p>
        </div>
            <div className='w-96 -mr-6 mt-10 sticky top-20 crosshair-blink'>
                <p>AURIGA'S LAUNCH PLATFORMS USE ELECTRICITY, AND <br />
                NOT PROFELLANTS, TO ACCELERATE PAYLOADS AND <br />
                PROJECTILES TO HYPERSONIC SPEEDS. OUR SCALABLE, <br />
                REUSABLE, AND CONTROLLABLE TECHNOLOGY POWERS <br />
                NEXT-GENERATION DEFENSE ANDA SPACE APPLICATIONS.</p>
                <div className='flex items-center justify-center gap-3 mt-5 bg-black w-36 h-10'>
                    <div  className=' text-blue-400'><BlinkingText text=":" /></div>
                    <p className='blink-text'>LEARN MORE</p>
                </div>
            </div>
        </div>
        <div className='w-full h-[920px] bg-zinc-900 text-white '>
            <div className='flex items-start justify-between gap-3 pt-14'>
            <div className='w-[755px] bg-black h-[840px] flex items-center justify-between px-9'>
                <p>AURIGA</p>
                <div>
                    <div className='w-1 h-2 -m-2 -ml-1  bg-white'></div>
                    <div className='w-1 h-2 ml-56  bg-white'></div>
                    <video autoPlay loop muted className='w-56' src="public/video1.mp4"></video>
                    <div className='w-1 h-2 ml-56  bg-white'></div>
                    <div className='w-1 h-2 -m-2 -ml-1  bg-white'></div>
                </div>
                <p>FOR <span className='text-sky-400'>DEFENSE</span> APPLICATTIONS</p>
            </div>
            <div className='w-[755px] bg-black h-[840px] flex items-center justify-between px-9'>
                <p>AURIGA</p>
                <div>
                    <div className='w-1 h-2 -m-2 -ml-1  bg-white'></div>
                    <div className='w-1 h-2 ml-56  bg-white'></div>
                    <video autoPlay loop muted className='w-56' src="public/video2.mp4"></video>
                    <div className='w-1 h-2 ml-56  bg-white'></div>
                    <div className='w-1 h-2 -m-2 -ml-1  bg-white'></div>
                </div>
                <p>FOR <span className='text-sky-400'>SPACE</span>   APPLICATIONS</p>
            </div>
            </div>
        </div>
        <div className='w-full h-[2600px] bg-zinc-900'>
            <div className='w-[1450px] h-11 bg-black flex items-center justify-center gap-3 m-auto text-white crosshair-blink'>
                <div className=' text-blue-400'><BlinkingText text=":" /></div>
                <p className='blink-text'>LEARN MORE</p>
            </div>
            <div className='h-[300px] w-full text-white flex items-center justify-end'>
                <div className='mr-20'>
                    <h1 className='text-white text-2xl'>OUR PRODUCTS</h1>
                    <p className='text-[12px] mt-8 font-bold'>AURIGA'S LAUNCH PLATFORMS ARE BUILT ON A UNIDIED, <br />
                    REUSABLE, AND ALL-ELECTRIC ARCHITECTURE ENGINEED TO <br />
                    DELIVER MISSION SUCCED AND EXPAND OPERATIONAL CAPABILITY.</p>
                </div>
            </div>
            <div className='w-full h-[400px] flex justify-start items-center gap-28'>
                <div className='w-[450px] h-80 ml-10'>
                    <div className='w-1 h-2 bg-white -m-2'></div>
                    <div className='w-1 h-2 bg-white ml-[450px]'></div>
                    <img className='w-[450px] h-80 object-cover' src="https://cdn.prod.website-files.com/68f63cda624e53d40fdb3bf5/691eed811f5d77f3f0d736aa_home-products-asset_01.png" alt="photo" />
                    <div className='w-1 h-2 bg-white ml-[450px]'></div>
                    <div className='w-1 h-2 bg-white -m-2'></div>
                </div>
                <div className='text-white text-end'>
                    <h1 className='pb-24'>_01</h1>
                    <p className='text-sky-400 text-2xl mr-3'>HYPERSONIC TESTING</p>
                    <p className='text-[12px] text-start ml-16 pb-24'>RECOVERABLE, HIGH-CADENCE, <br />
                    FLIGHT-REPRESENTATIVE <br />
                    TESTING ON THE GROUND.</p>
                </div>
            </div>
            <div className='w-full h-[600px] flex justify-start items-start gap-28 text-white'>
                <div className='w-[1000px] h-80 ml-10'>
                    <div className='w-1 h-2 bg-white -m-2'></div>
                    <div className='w-1 h-2 bg-white ml-[1000px]'></div>
                    <img src="https://cdn.prod.website-files.com/68f63cda624e53d40fdb3bf5/691eed9eb33e17dd05162d74_home-products-asset_02.webp" alt="" />
                    <div className='w-1 h-2 bg-white ml-[1000px]'></div>
                    <div className='w-1 h-2 bg-white -m-2'></div>
                </div>
                <div className='text-end ml-8'>
                    <h1 className='pb-52'>_02</h1>
                    <p className='text-sky-400 text-3xl pr-10'>LAUNCHED EFFECT</p>
                    <p className='text-[12px] text-start ml-16'>DYNAMIC DEPLYOMENT OF UNMANNED <br />
                    VEHICLES, TARGETS, DECOYS, <br />
                    AND COUNTER-UAS EFFECTORS.</p>
                </div>
            </div>
            <div className='w-full h-[510px] flex justify-end items-start gap-28 text-white'>
                <div className='flex-col text-start mt-60'>
                    <p className='text-sky-400 text-3xl '>MISSILE DEFENSE</p>
                    <p className='text-[12px]'>AFFORDABLE, RAPID INTERCEPTORS <br />
                    ACROSS ALL DOMAINS, POWERED <br />
                    BY ELECTROMAGINETIC LAUNCH.</p>
                </div>
                <div className='w-[1000px] h-80 mr-10 '>
                    <div className='w-1 h-2 bg-white -m-2'></div>
                    <div className='w-1 h-2 bg-white ml-[1000px]'></div>
                    <img  src="https://cdn.prod.website-files.com/68f63cda624e53d40fdb3bf5/691eed82878aeca4369833e5_home-products-asset_03.png" alt="" />
                    <div className='w-1 h-2 bg-white ml-[1000px]'></div>
                    <div className='w-1 h-2 bg-white -m-2'></div>
                </div>

  
            </div>                
            <div className='w-full h-[500px] flex justify-end items-center gap-18 -ml-10' >
                <div className='flex-col text-start'>
                    <p className='text-4xl text-blue-400 mr-20 mt-10'>SPACE LAUNCH</p>
                    <p className='text-[12px] text-white ml-20 mt-5'>ON-DEMAND, RESPONSIVE, AND <br />
                    AFFORDABLE ACCES TO ORBIT.</p>
                    <h1 className='text-white -ml-28 mt-20'>_04</h1>
                </div>
                <div className='w-[500px] h-80'>
                    <div className='w-1 h-2 bg-white -m-2'></div>
                    <div className='w-1 h-2 bg-white ml-[500px]'></div>
                    <img src="https://cdn.prod.website-files.com/68f63cda624e53d40fdb3bf5/691eed815c623aa308773e7d_home-products-asset_04.png" alt="" />
                    <div className='w-1 h-2 bg-white ml-[500px]'></div>
                    <div className='w-1 h-2 bg-white -m-2'></div>
                </div>
            </div>
            <section className="bg-black w-full h-[300px] flex items-center justify-start text-white pl-10 ">
                <div className="flex flex-col gap-5 relative z-10">
                    <h1 className="text-3xl md:text-4xl font-bold mb-5">
                        FORM STORED ELECTRICITY <br /> TO REUSABLE FLIGHT
                    </h1>
                    <div className="flex items-center justify-center gap-3 w-80 h-10 bg-zinc-800 px-3 crosshair-blink">
                        <div className=' text-blue-400'><BlinkingText text=":" /></div>
                        <p className="text-sm md:text-[12px] blink-text">LEARN MORE ABOUT OUR TECHNOLOGY</p>
                    </div>
                </div>
            </section>
        </div>
    </section>
  )
}