import img from "../assets/icons/img6.svg";
import img1 from "../assets/icons/img25.svg";
import Button from "./ui/Button";
const PostPilot = () => {
  return (
    <>
      <div className="pt-[86px] pb-[111px] text-[#2E2F35]">
        <div className="mx-auto flex  max-w-[941px] mb-[145px]">
          <h1 className="font-bold sm:text-[70px] text-[47px] text-center">
            PostPilot makes it a <span className="font font-light">cinch</span>{" "}
            to send personalized, profit-generating postcards.
          </h1>
        </div>
        <div>
          <div className="max-w-[390px]">
            <h1 className="font-bold sm:text-[67px] text-[47px]">
              <span className="font">Powerful</span> acquisition & retention
            </h1>
          </div>
          <div className="max-w-[517px] my-[31px] ">
            <span className="text-[15px] sm:text-[19px] font-light">
              Send one-off or triggered campaigns to customers & prospects.
              Target email leads with MailMatch™.
            </span>
            <div className="w-full border p-[34px] border-[#D1C7BE] mt-[49px] rounded-[15px]">
              <span className="text-[13px] sm:text-[17px] text-[#58595D] ">
                It’s like Klaviyo for direct mail. The results are absolutely
                insane.
              </span>
              <div className="flex mt-[17px] justify-between">
                <span className="text-[14px] text-[#A89B90] ">
                  Ash Melwani, CMO
                </span>
                <img src={img} alt="" />
              </div>
            </div>
            <div className="w-full border p-[34px] border-[#D1C7BE] mt-[49px] rounded-[15px]">
              <span className="text-[13px] sm:text-[17px] text-[#58595D] ">
                It’s like Klaviyo for direct mail. The results are absolutely
                insane.
              </span>
              <div className="flex mt-[17px] justify-between">
                <span className="text-[14px] text-[#A89B90] ">
                  Ash Melwani, CMO
                </span>
                <img src={img} alt="" />
              </div>
            </div>
          </div>
          <div className="max-w-[645px] ml-auto ">
            <h1 className="font-bold sm:text-[60px] text-[40px] mb-[31px]">
              <span className="font">Fight back</span> against iOS updates,
              jacked-up CPCs & spam folders
            </h1>

            <span className="text-[15px] sm:text-[19px] font-light ">
              Deliver your message to all of your customers — for less than the
              cost of a click.
            </span>
            <div className="w-full border p-[34px] border-[#D1C7BE] mt-[49px] rounded-[15px]">
              <span className="text-[13px] sm:text-[17px] text-[#58595D] ">
                PostPilot is our new weapon against sinking email engagement and
                rising PPC costs. The results and ROI have been outstanding.
                It’s now one of our core marketing channels to increase
                acquisition & LTV.
              </span>
              <div className="flex mt-[17px] justify-between">
                <span className="text-[14px] text-[#A89B90] ">
                  Ash Melwani, CMO
                </span>
                <img src={img1} alt="" />
              </div>
            </div>
          </div>
          <div className="max-w-[645px] mt-[126px] mb-[48px]">
            <h1 className="font-bold sm:text-[60px] text-[40px] mb-[31px]">
              Done for <span className="font">you</span>
            </h1>

            <span className="text-[15px] sm:text-[19px] font-light ">
              From design & strategy to stamp-licking, our ecom experts help you
              every step of the way.
            </span>
            <div className="w-full border p-[34px] border-[#D1C7BE] mt-[49px] rounded-[15px]">
              <span className="text-[13px] sm:text-[17px] text-[#58595D] ">
                The team is so knowledgeable and beyond helpful. I’m blown away
                by their communication, detail, and attentiveness and always
                feel like they have our best interest in mind. Definitely worth
                a try.
              </span>
              <div className="flex mt-[17px] justify-between">
                <span className="text-[14px] text-[#A89B90] ">
                  Ash Melwani, CMO
                </span>
                <h1 className="font-bold text-[#58595D]">P A R A G O N</h1>
              </div>
            </div>
          </div>
          <Button
            variant="medium"
            buttonClassName="sm:px-[65px] sm:py-[22px] bg-[#FF6D2C] sm:w-[261px] sm:h-[64px] font1  sm:text-[13px]  "
          >
            TRY IT RISK-FREE
          </Button>
        </div>
      </div>
    </>
  );
};

export default PostPilot;
