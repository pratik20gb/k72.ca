import React from "react";
import Video from "../components/home/Video";
import HomeHeroText from "../components/home/HomeHeroText";
import HomeBottomText from "../components/home/HomeBottomText";
const Home = () => {
  return (
    <div>
      <div className="h-screen w-screen fixed ">
        <Video></Video>
      </div>
      <div className="h-screen w-screen overflow-hidden pb-5 relative flex flex-col justify-between">
        <HomeHeroText></HomeHeroText>
        <HomeBottomText></HomeBottomText>
      </div>
    </div>
  );
};

export default Home;
