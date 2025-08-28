import Button from "../components/ui/Button";
import img from "../assets/icons/img14.svg";
import img1 from "../assets/icons/img15.svg";
import img2 from "../assets/icons/img16.svg";
import img3 from "../assets/icons/img17.svg";
import img4 from "../assets/icons/img6.svg";

const Obvi = () => {
  return (
    <>
      <div className="sm:flex w-full ">
        <div className="max-w-[100%] sm:w-[50%] sm:mb-0 mb-[30px]">
          <img src={img} alt="" />
        </div>
        <div className="max-w-[100%] sm:w-[50%] flex flex-col items-center">
          <h1 className="font-bold text-[40px] text-center sm:text-[63px] sm:w-[665px] w-[365px] text-[#2E2F35]">
            How <span className="font-medium font">Obvi</span> Drives Profits
            with Hands-Off Postcard Campaigns
          </h1>
          <div className="text-center w-[300px] sm:w-[600px]">
            <span className="text-[20px] text-[#58595D] ">
              The 🚀 supplements brand wanted to offset high ad costs and reach
              dormant customers. They scored 1000%+ ROIs.
            </span>
          </div>
          <div className="flex sm:justify-between gap-x-[20px] my-[48px]  ">
            <div className="flex flex-col">
              <h1 className="text-[34px] font-bold text-[#2E2F35]">1468%</h1>
              <span className="text-[14px] font-light text-[#58595D] ml-[10px]">
                ROI
              </span>
            </div>
            <div className="flex flex-col">
              <h1 className="text-[34px] font-bold text-[#2E2F35]">8.59%</h1>
              <span className="text-[14px] font-light text-[#58595D]">
                Conversion Rate
              </span>
            </div>
            <div className="flex flex-col">
              <h1 className="text-[34px] font-bold text-[#2E2F35]">$73.457</h1>
              <span className="text-[14px] font-light text-[#58595D] ">
                Sales Generated
              </span>
            </div>
          </div>
            <Button
              variant="medium"
              buttonClassName="sm:px-[65px] sm:py-[22px]    bg-[#FF6D2C]   sm:w-[261px] sm:h-[64px] font1  sm:text-[13px]   mb-[48px]"
            >
              READ CASE STYDE
            </Button>
          <div className="flex  justify-between max-w-[80%] ml-[20px] gap-x-[20px]">
            <button className="border-b-[3px]   focus:opacity-100 opacity-25 pb-[9px] focus:border-sky-700">
              <img src={img4} alt="" />
            </button>
            <button className="border-b-[3px]   focus:opacity-100 opacity-25 pb-[9px] focus:border-sky-700">
              <img src={img3} alt="" />
            </button>
            <button className="border-b-[3px]   focus:opacity-100 opacity-25 pb-[9px] focus:border-sky-700">
              <img src={img2} alt="" />
            </button>
            <button className="border-b-[3px]   focus:opacity-100 opacity-25 pb-[9px] focus:border-sky-700">
              <img src={img1} alt="" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Obvi;
