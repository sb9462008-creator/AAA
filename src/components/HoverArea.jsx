import React, { useState } from 'react';
import MouseFollow from '../animation/MouseFollow'

export default function HoverArea() {
    const [active, setActive] = useState(false);
    const [pos, setPos] = useState({x: 0, y: 0});

    const BOX_W = 160;
    const BOX_H = 90;

    const onMOve = (e) => {
        setPos({
        x: e.clientX - BOX_W / 2,
        y: e.clientY - BOX_H / 2,
        });
    };

  return (
    <div
     onMouseEnter = {() => setActive(true)}
     onMouseLeave = {() => setActive(false)}
     onMouseMove = {onMOve}
     className='overflow-hidden'
     style={{
        height: 750,
        width: 1521,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 18,
        
     }}
    >
      <img className='object-cover w-full over ' src="background_extracted.png" alt="" />
      <MouseFollow active={active} x={pos.x} y={pos.y}/>
    </div>
  )
}

