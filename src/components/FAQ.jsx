import React from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Reveal from "../animation/Reveal";
import Reveal1 from "../animation/Reveal1";
import Reveal2 from "../animation/Reveal2";
import BlinkingText from "../animation/BlinkingText";

// ===== FAQ COMPONENT =====
export default function FAQ() {
  return (
    <div className="w-full bg-black text-white">

      <div className="sticky top-0 z-20 bg-black">
        <div className="pt-20 space-y-0">


          <section className="border-t border-white/10 h-[250px]">
            <div className="max-w-[1500px] w-full mx-auto h-full flex items-center gap-24 px-10">
              <video src="./public/video4.mp4" autoPlay loop muted className="w-60 h-40 object-cover" />
              <div className="text-cyan-400 text-lg">
                01_<span className="ml-2">CHARGE :</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-4">
                  ELECTRIC POWER IN, READY FOR LAUNCH.
                </h2>
                <p className="text-xs leading-6 opacity-70 max-w-md">
                  OUR ENERGY STORAGE SYSTEMS ARE <br />
                  CHARGED FROM STANDARD ELECTRICAL <br />
                  INFRASTRUCTURE.
                </p>
              </div>
            </div>
          </section>

          <section className="border-t border-white/10 h-[250px]">
            <Reveal2>
              <div className="max-w-[1500px] w-full mx-auto h-full flex items-center gap-24 px-10">
                <video src="./public/video5.mp4" autoPlay loop muted className="w-60 h-40 object-cover grayscale mt-10"></video>
                <div className="text-cyan-400 text-lg">
                  02_<span className="ml-2">ACCELERATE :</span>
                </div>
                <div>
                  <h2 className="text-2xl font-bold mb-4">
                    MAGNETIC FIELDS DELIVER PRECISE ACCELERATION.
                  </h2>
                  <p className="text-xs leading-6 opacity-70 max-w-md">
                    PRECISELY-TIMED MAGNETIC FIELDS <br />
                    PUSH THE PAYLOAD ALONG THE TRACK.
                  </p>
                </div>
              </div>
            </Reveal2>
          </section>


          <section className="border-t border-white/10 h-[250px]">
            <Reveal1>
              <div className="max-w-[1500px] w-full mx-auto h-full flex items-center gap-24 px-10">
                <video className="w-60 h-40 object-cover mt-10" autoPlay loop muted src="./public/video6.mp4"></video>
                <div className="text-white text-lg">
                  03_<span className="ml-2 text-cyan-400">LAUNCH :</span>
                </div>
                <div>
                  <h2 className="text-2xl font-bold mb-4">
                    CLEAN, REPEATABLE, AND SCALABLE.
                  </h2>
                  <p className="text-xs leading-6 opacity-70 max-w-md">
                    EVERY LAUNCHER IS FULLY REUSABLE <br />
                    AND ADAPTABLE.
                  </p>
                </div>
              </div>
            </Reveal1>
          </section>

        </div>
      </div>


      <div className="h-[750px]" />

      <Reveal>
        <section className="relative h-[850px] w-full overflow-hidden z-30">
          <video
            autoPlay
            loop
            muted
            className="absolute inset-0 w-full h-full object-cover"
            src="/video3.mp4"
          />

          <div className="absolute inset-0 bg-black/50" />

          <div className="relative z-10 max-w-[1500px] mx-auto h-full flex flex-col justify-end px-10 pb-20 font-bold">
            <h1 className="text-2xl mb-4 text-white">WHO WE ARE</h1>

            <p className="text-[16px] opacity-80 max-w-xl text-white">
              We’re a team of engineers, innovators, and builders <br />
               driven by a shared purpose: to redefine how things move. <br />
               By combining proven physics with fresh thinking, we build <br />
                launch systems designed for reuse, precision, and progress.
            </p>

            <div className="mt-8 flex w-40 items-center justify-end gap-5 bg-white pr-10 py-2 crosshair-blink">
              <div className="text-blue-400"><BlinkingText text=":" /></div>
              <p className="text-xs text-black blink-text">ABOUT US</p>
            </div>
          </div>
        </section>
      </Reveal>


      <Reveal>
        <section className="relative h-[850px] w-full overflow-hidden z-40">
          <img
            className="absolute inset-0 w-full h-full object-cover"
            src="https://cdn.prod.website-files.com/68f63cda624e53d40fdb3bf5/68ff7f9e5781272267e18dc1_git-bg-p-2000.webp"
            alt=""
          />
          <div className="relative z-10 max-w-[1500px] mx-auto h-full flex justify-center items-center px-10 pb-20 font-bold">
            <div className="text-center flex flex-col items-center gap-20" >
            <h1 className="text-2xl text-white">AURIGA</h1>
            <p className="text-[18px] opacity-80 max-w-xl text-white">WHETHER YOU'RE BUILDING FOR DEFENDE, ADVANCING <br />
            SPACE ACCESS, OR EXPLORING HOW WE CAN <br />
            SUPPORT YOUR MISSION, OUR TEAM IS HERE TO TALK.</p>
            <div className="flex w-40 items-center justify-center gap-5 bg-black py-2 pr-2 crosshair-blink">
              <div className="text-blue-400"><BlinkingText text=":" /></div>
              <p className="text-xs text-white blink-text">GET IN TOUCH</p>
            </div>
            </div>
          </div>
        </section>
      </Reveal>

    </div>
  );
}
