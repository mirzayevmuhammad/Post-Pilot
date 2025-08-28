import "../assets/style/font.css";
import img1 from "../assets/icons/img2.svg";
import img2 from "../assets/icons/img3.svg";
import img3 from "../assets/icons/img4.svg";
import img4 from "../assets/icons/img5.svg";

const Sections = () => {
  return (
    <>
      <div className="sm:pt-[107px] pt-[77px]">
        <h1 className="max-w-[690px] mx-auto text-[#2E2F35] sm:text-[63px] text-[43px] text-center  font-bold">
          Trusted by thousands of top DTC{" "}
          <span className=" font font-medium">brands.</span>
        </h1>
        <div className="mt-[59px] sm:flex-row flex flex-col  items-center gap-y-[50px] sm:gap-x-[64px] sm:pb-[97px] pb-[77px]">
          <div>
            <img src={img1} alt="" />
          </div>
          <div>
            <img src={img4} alt="" />
          </div>
          <div>
            <img src={img3} alt="" />
          </div>
          <div>
            <img src={img2} alt="" />
          </div>
        </div>
      </div>
    </>
  );
};

export default Sections;
