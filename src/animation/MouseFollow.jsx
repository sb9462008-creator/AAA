import React from 'react'
import { useRef } from 'react'
import { useEffect } from 'react'

export default function MouseFollow({active, x, y}) {
    const ref = useRef(null);
    const pos = useRef({cx: x, cy: y});

    useEffect(() => {
        if(!active) return;

        const el = ref.current;
        const lerp = (a, b, t) => a + (b - a) * t;
        const SMOOTH = 0.10;

        let raf;

        const animate = () => {
            pos.current.cx = lerp(pos.current.cx, x, SMOOTH);
            pos.current.cy = lerp(pos.current.cy, y, SMOOTH);

            el.style.transform = `translate3d(${pos.current.cx}px, ${pos.current.cy}px, 0)`;

            raf = requestAnimationFrame(animate);
        };

        animate();

        return () => cancelAnimationFrame(raf);
    }, [active, x, y]);
    if(!active) return null;
    
  return (
    <div
      ref={ref}
      style={{
        position: "fixed",
        left: 0,
        top: 0,
        width: 250,
        height: 160,
        background: "#111",
        color: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 0,
      }}>
        <div className='flex items-center justify-center z-50 gap-3 crosshair-blink'>
            <h1 className='pt-2 text-sky-400 rotate-90'> </h1>
            <p className='blink-text'>[<span className='text-sky-400'>▲</span> GET TO KNOW US ]</p>
        </div>
        <div className='absolute'>
        <video autoPlay loop muted className='w-full h-40 object-cover' src="video.mp4"></video>
        </div>
        <div style={line("top")}/>
        <div style={line("bottom")}/>
        <div style={line("left")}/>
        <div style={line("right")}/>
        <div style={line("top-right")}/>
        <div style={line("top-left")}/>
        <div style={line("bottom-right")}/>
        <div style={line("bottom-left")}/>
    </div>
  );
}

function line(dir) {
    const common = {
        position: "absolute",
        backgroundColor: "#fff",
        zIndex: -100,
    };

    switch (dir) {
        case "top":
            return { ...common, top: -50, left: "50%", width: 1, height: 900 };

        case "bottom":
            return { ...common, bottom: -50, left: "50%", width: 1, height: 900 };
        case "left":
            return { ...common, top: "50%", left: -50, width: 1500, height: 1 };
        case "right":
            return { ...common, top: "50%", right: -50, width: 1500, height: 1 };       
        case "top-right":
            return { ...common, top: -6, right: -6, width: 6, height: 8 };
        case "top-left":
            return { ...common, top: -6, left: -6, width: 6, height: 8 };
        case "bottom-right":
            return { ...common, bottom: -6, right: -6, width: 6, height: 8 };
        case "bottom-left":
            return { ...common, bottom: -6, left: -6, width: 6, height: 8};
    }
    };