import React from "react";
import { Link } from "react-router-dom";
const HomeBottomText = () => {
  return (
    <div className="font-[font2] flex justify-center items-center gap-2 text-white">
      <div className="text-[6.5vw] hover:border-[#D3FD50] hover:text-[#D3FD50] leading-[7vw] uppercase border-5 px-14 pt-5 pb-0  border-white rounded-full ]">
        <Link to="/projects">Projects</Link>
      </div>
      <div className="text-[6.5vw]  hover:border-[#D3FD50] hover:text-[#D3FD50] leading-[7vw] uppercase border-5 px-14 pt-5 pb-0 border-white rounded-full ]">
        <Link to="/agence">Agence</Link>
      </div>
    </div>
  );
};

export default HomeBottomText;
