import { MenuOutlined } from "@ant-design/icons";
import type { GetProp, MenuProps } from "antd";
import { Divider, Drawer, Menu, message } from "antd";
import React, { useState } from "react";
import { IMaskInput } from "react-imask";
import "../assets/style/button.css";
import Input from "./ui/Input";

type MenuItem = GetProp<MenuProps, "items">[number];

const items: MenuItem[] = [
  {
    key: "1",
    label: "Resources",
  },
  {
    key: "sub1",
    label: "Success stories",
    children: [
      { key: "3", label: "Option 3" },
      { key: "4", label: "Option 4" },
      {
        key: "sub1-2",
        label: "Submenu",
        children: [
          { key: "5", label: "Option 5" },
          { key: "6", label: "Option 6" },
        ],
      },
    ],
  },
  {
    key: "2",
    label: "Company",
  },

  {
    key: "sub2",
    label: "Pricing",
    children: [
      { key: "7", label: "Option 7" },
      { key: "8", label: "Option 8" },
      { key: "9", label: "Option 9" },
      { key: "10", label: "Option 10" },
    ],
  },
];

const Header: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [open1, setOpen1] = useState(false);
  const [open2, setOpen2] = useState(false);

  const showDrawer = () => {
    setOpen(true);
  };

  const showDrawer1 = () => {
    setOpen1(true);
  };
  const showDrawer2 = () => {
    setOpen2(true);
  };

  const onClose = () => {
    setOpen(false);
  };
  const onClose1 = () => {
    setOpen1(false);
  };
  const onClose2 = () => {
    setOpen2(false);
  };

  const [messageApi, contextHolder] = message.useMessage();
  const key = "updatable";

  const openMessage = () => {
    messageApi.open({
      key,
      type: "loading",
      content: "Loading...",
    });
    setTimeout(() => {
      messageApi.open({
        key,
        type: "success",
        content: "Loaded!",
        duration: 2,
      });
    }, 1525);
  };

  return (
    <>
      <div className=" flex justify-between sm:px-[75px]  px-[25px] pt-[40px]  fixed bg-white w-full shadow1 z-40">
        <img src="Logo.svg" alt="Logo" />
        <div className="flex mr-[27px] ">
          <nav className="text-[#222222] font-light sm:text-[14px] sm:mr-[27px] hidden sm:flex items-center sm:gap-x-[29px]">
            <a href="#"></a>
            <select>
              <option>Resources</option>
            </select>
            <a href="#">Success stories</a>
            <select>
              <option>Company</option>
            </select>
            <a href="#">Pricing</a>
          </nav>
          <div className="flex sm:gap-x-[17px]">
            <button
              onClick={showDrawer}
              className="btn shadow hidden sm:flex small"
            >
              Login
            </button>
            <button
              onClick={showDrawer1}
              className=" btn shadow hidden sm:flex bg-[#FF6D2C] medium "
            >
              Create free Account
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
              {contextHolder}

              <button
                onClick={openMessage}
                className="btn medium shadow font   bg-[#09a89bbd] w-[55%] ml-[70px] mt-[30px]"
              >
                Submit
              </button>
            </Drawer>
            <Drawer
              title="Create Free Accound"
              closable={{ "aria-label": "Close Button" }}
              onClose={onClose1}
              open={open1}
            >
              <Input type="text" placeholder="Username" />
              <IMaskInput
                className="font w-full px-[17px] py-[10px] text-[17px] border-[3px] placeholder:text-[#00938779] text-[#009387] outline-0 border-[#009387] shadow1 rounded-[19px] mb-[17px]"
                mask="{+998} 00 000 00 00"
                placeholder="Phone Number"
                defaultValue="+998"
                unmask="+998000000000"
                inputMode="tel"
                minLength={17}
              />
              <Input type="email" placeholder="Email" />
              <Input type="password" placeholder="Password" />
              {contextHolder}

              <button
                onClick={openMessage}
                className="btn medium shadow font   bg-[#09a89bbd] w-[55%] ml-[70px] mt-[30px]"
              >
                Submit
              </button>
            </Drawer>
            <button onClick={showDrawer2} className="sm:hidden flex">
              <MenuOutlined />
            </button>
            <Drawer
              title="Menu"
              closable={{ "aria-label": "Close Button" }}
              onClose={onClose2}
              open={open2}
            >
              <Divider type="vertical" />
              <Menu
                style={{ width: 340 }}
                defaultSelectedKeys={["1"]}
                defaultOpenKeys={["sub1"]}
                items={items}
              />
              <br />
              <br />
              <br />
              <div className="flex flex-col gap-y-[17px]">
                <button onClick={showDrawer} className="btn shadow  small">
                  Login
                </button>
                <button
                  onClick={showDrawer1}
                  className=" btn shadow  bg-[#FF6D2C] medium "
                >
                  Create free Account
                </button>
              </div>
            </Drawer>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
