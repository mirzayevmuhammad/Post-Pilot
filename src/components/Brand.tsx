import "../assets/style/font.css";
import img1 from "../assets/icons/img7.svg";
import img2 from "../assets/icons/img8.svg";
import img3 from "../assets/icons/img9.svg";
import img4 from "../assets/icons/img10.svg";
import img5 from "../assets/icons/img11.svg";
import img6 from "../assets/icons/img12.svg";

const Brand = () => {
  return (
    <>
      <div className="flex flex-col items-center">
        <div className="font-bold text-[44px] sm:text-[64px] sm:flex flex-col items-center text-center mt-[77px] sm:mt-[107px]">
          <h1>Everything your brand needs to</h1>
          <span className="font font-medium">
            make your brand unforgettable
          </span>
        </div>

        <div className="">
          <div className="sm:flex   sm:justify-between mt-[64px]">
            <div className="w-[423px] h-[506px] bg-[#FDF3EA] p-[40px] mb-[30px]">
              <img src={img1} alt="" />
              <div className=" text-center mt-[48px]">
                <h1 className="text-[28px] font-bold px-[10px]">
                  Plug-and-play with your stack
                </h1>
                <span className="text-[16px] font-light text-[#58595D]">
                  Native integrations provide seamless segmentation, automation
                  & tracking. No clunky spreadsheets.
                </span>
              </div>
            </div>
            <div className="w-[423px] h-[506px] bg-[#E0F8F2] mb-[30px] p-[51px]">
              <img src={img2} alt="" className="mt-[84px]" />
              <div className=" text-center mt-[48px]">
                <h1 className="text-[28px] font-bold px-[10px]">
                  Run campaigns on autopilot
                </h1>
                <span className="text-[16px] font-light text-[#58595D]">
                  Ink profits while you sleep: Just set it and forget it.
                </span>
              </div>
            </div>
            <div className="w-[423px] h-[506px] bg-[#EEECFF]  p-[50px]">
              <img src={img3} alt="" />

              <div className=" text-center mt-[48px]">
                <h1 className="text-[28px] font-bold px-[10px]">
                  Real-time ROI dashboard
                </h1>
                <span className="text-[16px] font-light text-[#58595D]">
                  Track performance of every postcard by customer or discount
                  code. Your CFO will love it.
                </span>
              </div>
            </div>
          </div>
          <div className="sm:flex  gap-x-[30px]  mb-[96px]">
            <div className="w-[423px] h-[506px] bg-[#E0F8F2] p-[50px] ">
              <img src={img4} alt="" />
              <div className=" text-center mt-[30px]">
                <h1 className="text-[28px] font-bold px-[10px]">
                  Deliver WOW with *real* handwritten cards
                </h1>
                <span className="text-[16px] font-light text-[#58595D]">
                  Our proprietary robots use real pens and ink for an
                  unforgettable VIP touch.
                </span>
              </div>
            </div>
            <div className="w-[423px] h-[506px]  bg-[#FDF3EA] p-[60px] sm:mt-[0px] mt-[30px]">
              <img src={img5} alt="" />

              <div className=" text-center mt-[48px]">
                <h1 className="text-[28px] font-bold px-[10px]">
                  Predictable pricing{" "}
                </h1>
                <span className="text-[16px] font-light text-[#58595D]">
                  Unlike CPCs, postage rates don’t change based on competition
                  or who you’re targeting.
                </span>
              </div>
            </div>
            <div className="w-[423px] h-[506px] bg-[#EEECFF] sm:mt-[0px] p-[50px] mt-[30px]">
              <img src={img6} alt="" />

              <div className=" text-center mt-[48px]">
                <h1 className="text-[28px] font-bold px-[10px]">
                  Complimentary concierge service
                </h1>
                <span className="text-[16px] font-light text-[#58595D]">
                  DTC is in our DNA. Our pros will build your strategy and
                  custom designs using battle-tested best practices.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Brand;
