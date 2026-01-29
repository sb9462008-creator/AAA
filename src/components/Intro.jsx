import { useEffect, useState } from "react";

export default function Intro({ onFinish }) {
  const [startLoading, setStartLoading] = useState(false);
  const [percent, setPercent] = useState(0);
  const [exit, setExit] = useState(false);


  useEffect(() => {
    const timer = setTimeout(() => {
      setStartLoading(true);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);


  useEffect(() => {
    if (!startLoading) return;

    const interval = setInterval(() => {
      setPercent((p) => {
        if (p >= 100) {
          clearInterval(interval);


          setExit(true);


          setTimeout(() => {
            onFinish();
          }, 700);

          return 100;
        }
        return p + 1;
      });
    }, 25);

    return () => clearInterval(interval);
  }, [startLoading, onFinish]);

  return (
    <div
      className={`fixed inset-0 bg-black z-50 text-white transition-transform duration-700 ease-in-out
      ${exit ? "translate-x-full" : "translate-x-0"}`}
    >

      <span className="absolute top-4 left-4 text-xs">{percent}%</span>
      <span className="absolute top-4 right-4 text-xs">{percent}%</span>
      <span className="absolute bottom-4 left-4 text-xs">{percent}%</span>
      <span className="absolute bottom-4 right-4 text-xs">{percent}%</span>


      {!startLoading && (
        <div className="absolute left-10 top-2/4 -translate-y-1/2">
          <div className="flex items-center  gap-2 text-cyan-400">
            <span><img src="https://cdn.prod.website-files.com/68f63cda624e53d40fdb3bf5/68f9d734197834f0e5eadd8c_auriga-symbol.svg" alt="" /></span>
            <span className="tracking-widest">AURIGA</span>
          </div>
          <div className="mt-2 w-8 h-[1px] bg-cyan-400" />
        </div>
      )}


      {startLoading && (
        <div className="absolute left-20 right-20 top-[435px]">
          <div className="relative h-[1px] bg-cyan-400">
            <div
              className="absolute -top-8 text-cyan-400"
              style={{ left: `${percent}%` }}
            >
              <img src="https://cdn.prod.website-files.com/68f63cda624e53d40fdb3bf5/68f9d734197834f0e5eadd8c_auriga-symbol.svg" alt="" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
