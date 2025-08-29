import React from "react";
import Video from "./Video";

const HomeHeroText = () => {
  return (
    <div className="font-[font1] text-center mt-4 text-white">
      <div className="text-[10vw] justify-center items-center uppercase leading-[8vw]">
        L'étincelle
      </div>
      <div className="text-[10vw] flex justify-center items-start uppercase leading-[8vw]">
        qui
        <div className=" h-[8vw] w-[16vw] -mt-5 rounded-full overflow-hidden">
          <Video></Video>
        </div>
        génère
      </div>
      <div className="text-[10vw] justify-center items-center uppercase leading-[8vw]">
        la créativité
      </div>
    </div>
  );
};

export default HomeHeroText;
