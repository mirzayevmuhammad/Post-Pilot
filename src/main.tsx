import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Header from "./components/Header";
import "./index.css";
import Main from "./components/Main";
import Sections from "./components/Sections";
import Footer from "./components/Footer";
import Mail from "./components/Mail";
import PostPilot from "./components/PostPilot";
import Brand from "./components/Brand";
import Launch from "./components/Launch";
import DTC from "./components/DTC";
import Obvi from "./components/Obvi";
import Risk from "./components/Risk";
import Letest from "./components/Letest";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <div className="bg-white overflow-hidden">
      <Header />
      <Main />
      <div className="px-[75px]">
        <Sections />
      </div>
      <Mail />
      <div className="bg-[#FDF3EA] px-[75px]">
        <PostPilot />
      </div>
      <div className="px-[75px]">
        <Brand />
      </div>
      <div className="py-[96px] px-[75px] bg-[#E3F8F8]">
        <Launch />
      </div>
      <DTC />
      <div className="px-[75px] bg-[#EEECFF] py-[96px]">
        <Obvi />
      </div>
      <div className="px-[75px] bg-[#FF6D2C]">
        <Risk />
      </div>
      <div className="px-[75px] bg-[#F3FAFA]">
        <Letest />
      </div>
      <Footer />
    </div>
  </StrictMode>
);
