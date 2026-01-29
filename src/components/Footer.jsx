import React, { useState, useEffect } from 'react';

const Footer = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatUTC = (date) => date.toISOString().substr(11, 8);

  const laTime = time.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
    timeZone: 'America/Los_Angeles',
  });

  return (
    <footer className="bg-black text-white p-14 font-mono uppercase tracking-wider text-[12px]">

      <div className="mb-10">
        <h2 className="text-2xl md:text-3xl font-bold italic leading-tight">
          FROM <span className="text-cyan-400">EARTH TO SPACE</span>: POWERING THE
          <br />
          FUTURE OF HYPERSONIC PROPULSION.
        </h2>
      </div>


      <div className="flex items-start gap-20 mb-20">

        <div className="flex flex-col items-start gap-6 min-w-[300px]">
          <div className="relative w-52 h-52 border border-cyan-500 rounded-full flex items-center justify-center shadow-[0_0_14px_rgba(6,182,212,0.35)]">
            <div className="absolute inset-2 border border-cyan-900 rounded-full"></div>

            <div className="absolute w-[1px] h-7 bg-white origin-bottom bottom-1/2 rotate-[110deg]"></div>
            <div className="absolute w-[1px] h-6 bg-red-500 origin-bottom bottom-1/2 rotate-[-20deg]"></div>
            <div className="w-1.5 h-1.5 bg-white rounded-full z-10"></div>

            <div className="absolute top-2 w-[2px] h-3 bg-cyan-400"></div>
          </div>

          <div>
            <p className="text-gray-500 text-[10px]">Earth Time</p>
            <p className="mb-1 tracking-widest font-semibold text-gray-200">
              Los Angeles HQ
            </p>
            <p className="text-cyan-400 text-xl font-bold tracking-tighter">
              {laTime}
              <span className="text-[11px] ml-1 opacity-70">PST</span>
            </p>
          </div>
        </div>


        <div className="min-w-[280px]">
          <p className="text-gray-500 text-[10px]">Low Earth Orbit Time</p>
          <p className="mb-4 text-gray-200 font-semibold">ISS</p>

          <div className="w-full bg-gray-900 h-[2px] mb-6 relative overflow-hidden">
            <div className="absolute bg-cyan-400 h-full w-1/3 shadow-[0_0_10px_#22d3ee]"></div>
          </div>

          <div className="space-y-2">
            <p className="text-gray-300">
              Orbital Day <span className="text-cyan-400">06</span> of{' '}
              <span className="text-gray-500">16</span>
            </p>
            <p className="text-cyan-400 font-bold text-base tracking-widest">
              {formatUTC(time)} UTC
            </p>

            <div className="mt-5 leading-none">
              <p className="text-[10px] text-gray-600 mb-1">Next Sunrise</p>
              <p className="text-cyan-400 font-medium">58 MINS</p>
            </div>
          </div>
        </div>


        <div className="min-w-[280px]">
          <p className="text-gray-500 text-[10px]">Lunar Time</p>
          <p className="mb-4 text-gray-200 font-semibold">Moon Surface</p>

          <div className="w-full bg-gray-900 h-[2px] mb-6 relative overflow-hidden">
            <div className="absolute bg-cyan-400 h-full w-[45%] shadow-[0_0_10px_#22d3ee]"></div>
          </div>

          <div className="space-y-2">
            <p className="text-gray-300">
              Lunar Day <span className="text-cyan-400">11</span> of{' '}
              <span className="text-gray-500">30</span>
            </p>
            <p className="text-cyan-400 font-bold text-base tracking-widest">
              {formatUTC(time)} UTC
            </p>

            <div className="mt-5 leading-none">
              <p className="text-[10px] text-gray-600 mb-1">Next Sunrise</p>
              <p className="text-cyan-400 font-medium text-sm">19 DAYS</p>
            </div>
          </div>
        </div>


        <div className="w-80 h-96 flex items-center justify-center">
          <video
            autoPlay
            loop
            muted
            className="w-full h-full object-contain"
            src="/footer-symbol.webm"
          />
        </div>
      </div>

      <div className="pt-5 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center gap-4">
        <nav className="flex gap-8">
          {['Technology', 'Products', 'Careers', 'News & Media', 'Contact'].map(
            (item) => (
              <a
                key={item}
                href="#"
                className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 text-[10px]"
              >
                {item}
              </a>
            )
          )}
        </nav>

        <div className="text-[9px] text-gray-600 tracking-[0.2em]">
          Copyright © 2025{' '}
          <span className="text-gray-400">Auriga Space, Inc.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
