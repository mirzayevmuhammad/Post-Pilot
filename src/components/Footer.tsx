import { useState } from "react";
import img from "../assets/icons/img22.svg";
import img1 from "../assets/icons/img23.svg";
import Button from "./ui/Button";
import { Drawer } from "antd";
import Input from "./ui/Input";
const Footer: React.FC = () => {
  const [open, setOpen] = useState(false);
  const showDrawer = () => {
    setOpen(true);
  };
  const onClose = () => {
    setOpen(false);
  };

  return (
    <>
      <div className="px-[75px] bg-[#fff] pt-[96px]">
        <div className="flex sm:flex-row flex-col sm:items-start items-center text-center justify-center">
          <div className="max-w-[295px] sm:mr-[128px]">
            <img src={img} alt="" className="mb-[25px]  ml-[83px]" />
            <span className="text-[14px] text-[#58595D] ">
              Our paper is sourced from FSC-certified mills. We plant enough
              trees to more than double our paper usage.
            </span>
          </div>
          <div className="flex sm:flex-row flex-col gap-y-[33px] sm:items-start items-center gap-x-[127px] mb-[96px]">
            <div>
              <h1 className="font1 mb-[21px] text-[13px]">COMPANY</h1>
              <div className="flex flex-col gap-y-[13px]">
                <span className="text-[#2E2F35] text-[16px]">About us</span>
                <span className="text-[#2E2F35] text-[16px]">
                  Partner program
                </span>
                <span className="text-[#2E2F35] text-[16px]">Career</span>
                <span className="text-[#2E2F35] text-[16px]">Contact us</span>
                <span className="text-[#2E2F35] text-[16px]">
                  Privacy Policy
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-y-[13px] pt-[45px]">
              <span className="text-[#2E2F35] text-[16px]">Pricing</span>
              <span className="text-[#2E2F35] text-[16px]">Reviews</span>
              <span className="text-[#2E2F35] text-[16px]">
                Direct Mail Academy
              </span>
              <span className="text-[#2E2F35] text-[16px]">
                Success stories
              </span>
              <span className="text-[#2E2F35] text-[16px]">
                Terms & conditions
              </span>
            </div>
            <div>
              <h1 className="font1 mb-[21px] text-[13px]">CONTACT</h1>
              <div className="flex flex-col gap-y-[13px] ]">
                <span className="flex gap-x-2 text-[#2E2F35] sm:ml-0 ml-[35px] text-[16px]">
                  <img src={img1} alt="" />
                  support@postpilot.com
                </span>

                <span className="text-[#2E2F35] text-[16px] max-w-[284px]">
                  Printed with ❤️️️ at our facility in South Carolina.
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t-2 border-[#E6E6E7]  py-[49px] flex gap-x-[] justify-between">
          <div>
            <img src="Logo.svg" alt="logo" className="mb-[11px]" />
            <span className="text-[#2E2F35]  text-[14px] sm:max-w-[276px] ">
              © 2022 PostPilot, Inc. All rights reserved.
            </span>
          </div>
          <div className="flex sm:flex-row flex-col gap-x-[17px] gap-y-[20px]">
            <button onClick={showDrawer} className="btn small h-[50px] mt-[20px] shadow">
              Login
            </button>
            <Drawer
              title="Login"
              closable={{ "aria-label": "Close Button" }}
              onClose={onClose}
              open={open}
            >
              <div className="mt-[50px]"></div>
              <Input type="email" placeholder="Email" />
              <Input type="password" placeholder="Password" />
              <Button
                variant="medium"
                buttonClassName="font  bg-[#09a89bbd] w-[55%] ml-[70px] mt-[30px]"
              >
                Submit
              </Button>
            </Drawer>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
