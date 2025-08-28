import React from "react";
import "../assets/style/font.css";
import Button from "../components/ui/Button";
const Mail: React.FC = () => {
  return (
    <>
      <div className=" bg-[#F3FAFA]    px-[75px] py-[127px]">
        <div className="flex items-center ">
        <h1 className="sm:text-[63px] text-[43px] w-[650px]  text-center sm:mx-auto font-bold text-[#2E2F35] ">
          Why use direct mail? It
          <span className="font font-medium px-[7px]">works</span>
          like crazy.
        </h1>
        </div>
        <div className="pt-[58px] flex sm:flex-row flex-col gap-y-[50px]   items-center  sm:justify-between">
          <div className="max-w-[227px] text-center">
            <h1 className="text-[2E2F35] text-[63px] font-bold ">28x</h1>
            <span>Higher response rate than email & digital</span>
          </div>
          <div>
            <div className="flex mb-[11px] gap-x-[3px] ml-[17px]">
              <Button variant="long" buttonClassName="bg-[#FF6D2C]">
                90%
              </Button>

              <Button
                variant="small"
                buttonClassName="w-[90%] mt-[60px]  bg-[#e0f8f2]"
              >
                20%
              </Button>
            </div>
            <span>Your messages get read</span>
          </div>
          <div className="max-w-[240px] text-center ">
            <h1 className="text-[2E2F35] text-[60px] font-bold w-[240px]">17 Days</h1>
            <span>Lifespan of a postcard vs. seconds for email or SMS</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default Mail;
