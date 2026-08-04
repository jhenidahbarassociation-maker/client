import React from "react";
import Banner from "./home/Banner";
import MainContent from "./home/MainContent";
import CounterSection from "./home/CounterSection";

const HomePage = () => {
  return (
    <React.Fragment>
      <Banner />
      <CounterSection />
      {/* main content */}
      <MainContent />
    </React.Fragment>
  );
};

export default HomePage;
