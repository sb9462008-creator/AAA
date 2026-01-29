import React from "react";

function Navbar() {
  return (
    <nav className="sticky top-0 z-50">
      <div className="text-white flex justify-between pl-3 pr-3 w-full h-6 items-center text-xs pt-5 sticky top-0 z-50">
        <div className="mb-1 ml-2"><img src="https://cdn.prod.website-files.com/68f63cda624e53d40fdb3bf5/68f9d734197834f0e5eadd8c_auriga-symbol.svg" alt="" /></div>
        <div className="crosshair-blink"><p className="blink-text">TECHNOLOGY</p></div>
        <div className="crosshair-blink"><p className="blink-text">PRODUCTS</p></div>
        <div className="crosshair-blink"><p className="blink-text">CAREER</p></div>
        <div className="crosshair-blink"><p className="blink-text">NEWS & MEDIA</p></div>
        <div className="crosshair-blink"><p className="mr-2 blink-text">CONTACT</p></div>
      </div>
    </nav>
  );
}

export default Navbar;