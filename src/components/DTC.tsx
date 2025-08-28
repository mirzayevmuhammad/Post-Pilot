import Button from "../components/ui/Button";
import img from "../assets/icons/img13.svg";
const DTC = () => {
  return (
    <>
      <div className="">
        <h1 className="mt-[96px] mb-[73px] flex justify-center font-bold text-[40px] sm:text-[63px] text-[#2E2F35]">
          PostPilot is 🔥 for <span className="font font-medium">DTC</span>
        </h1>
        <img width={1533} src={img} alt="" className="sm:mb-[64px] mb-[54px] " />
        <div className="flex justify-center">
          <Button
            variant="medium"
            buttonClassName="sm:px-[65px] sm:py-[22px] bg-[#FF6D2C] sm:w-[261px] sm:h-[64px] font1  sm:text-[13px]   mb-[96px]"
          >
            TRY IT RISK-FREE
          </Button>
        </div>
      </div>
    </>
  );
};

export default DTC;
