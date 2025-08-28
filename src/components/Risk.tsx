import { Rate } from "antd";
import Button from "./ui/Button";
import img from "../assets/icons/img18.svg";
const Risk = () => {
  return (
    <>
      <div className=" max-w-[100%]  flex flex-col sm:flex-row">
        <div className="py-[95px] ">
          <h1 className="text-white  sm:text-[72px] text-[52px] font-bold w-[50%]">
            Try PostPilot Risk-Free
          </h1>
          <div className="mt-[17px] ">
            <span className="sm:text-[20px] text-[17px] text-white ">
              No contracts. No commitments. Guaranteed results.*
            </span>
            <div className="mt-[48px] sm:flex gap-x-[40px]">
              <Button
                variant="medium"
                buttonClassName="sm:px-[65px] sm:py-[22px]  bg-orange-700       sm:w-[261px] sm:h-[64px] font1  sm:text-[13px]   mb-[48px]"
              >
                READ CASE STYDE
              </Button>
              <div className="flex flex-col pt-[9px] gap-y-[7px] ism:tems-center mb-[0px] sm:mb-[0px]">
                <Rate />
                <span className="text-white">5.0 Shopify Rating</span>
              </div>
            </div>
            <span className="text-[14px] text-white ">
              * for qualified brands with over $1m annual Shopify revenue.
            </span>
          </div>
        </div>
        <div className=" flex justify-center items-center">
          <img width={800} height={1000} src={img} alt="" />
        </div>
      </div>
    </>
  );
};

export default Risk;
