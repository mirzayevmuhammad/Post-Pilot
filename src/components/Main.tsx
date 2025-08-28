import { Rate } from "antd";
import React from "react";
import "../assets/style/font.css";
import Button from "./ui/Button";
import img from "../assets/icons/img24.svg";
import "../assets/style/font.css";

const Main: React.FC = () => {
  return (
    <>
      <div className="sm:w-full  bg-[#E0F8F2] sm:px-[75px]  px-[35px] sm:py-[127px]  py-[77px]  overflow-hidden">
        <div className="sm:flex flex-col flex">
          <div className="sm:w-[990px] mt-[128px]">
            <h1 className="sm:text-[77px] text-[47px] font-bold text-[#2E2F35] ">
              <h1>Meet your </h1>
              <span className="font font-medium">favorite</span> new (old)
              marketing channel.
            </h1>
            <div className="sm:w-[553px]">
              <span className="text-[#58595D] sm:text-[20px] text-[15px] font-light ">
                Remarkable results. Easier than email. Postcard marketing
                reinvented for modern ecommerce.
              </span>
              <div className="mt-[47px] flex gap-x-[40px] items-center">
                <Button
                  variant="medium"
                  buttonClassName="sm:px-[65px] sm:py-[22px] bg-[#FF6D2C] sm:w-[261px] sm:h-[64px] font1  sm:text-[13px]  "
                >
                  TRY IT RISK-FREE
                </Button>
                <div className="flex flex-col gap-y-[7px] w-[40%]">
                  <Rate />
                  <span>5.0 Shopify Rating</span>
                </div>
              </div>
            </div>
          </div>
          <div className="sm:max-w-full w-[600px]   ">
            <img
              src={img}
              alt=""
              className="sm:absolute  left-[900px] top-[110px] z-0"
              width={625}
              height={625}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Main;
