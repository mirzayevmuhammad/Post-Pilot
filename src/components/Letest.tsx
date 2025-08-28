import img from "../assets/icons/img19.svg";
import img1 from "../assets/icons/img20.svg";
import img2 from "../assets/icons/img21.svg";

const Letest = () => {
  return (
    <>
      <div className="py-[95px]">
        <h1 className="sm:text-[68px] text-[58px]  text-[#2E2F35] font-bold sm:flex justify-center mb-[74px]">
          Latest trends & <span className="font font-medium">insights</span>
        </h1>
        <div className=" flex sm:flex-row flex-col gap-y-[30px] gap-x-[30px]">
          <div className="flex flex-col gap-y-[20px] max-w-[440px]">
            <img width={440} height={293} src={img2} alt="" />

            <h1 className="text-[26px] text-center font-semibold">
              3 Low-Cost Campaigns You Must Run to Win BFCM
            </h1>
          </div>
          <div className="flex flex-col gap-y-[20px] max-w-[440px]">
            <img width={440} height={293} src={img1} alt="" />

            <h1 className="text-[26px] text-center font-semibold">
              Postcard Marketing: The Definitive Guide to High ROI [2022]
            </h1>
          </div>
          <div className="flex flex-col gap-y-[20px] max-w-[440px] sm:mb-[132px]">
            <img width={440} height={293} src={img} alt="" />
            <h1 className="text-[26px] text-center font-semibold">
              The Ultimate Guide to Thank You Notes for Ecommerce
            </h1>
          </div>
        </div>
      </div>
    </>
  );
};

export default Letest;
