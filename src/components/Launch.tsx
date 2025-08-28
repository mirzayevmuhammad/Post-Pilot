import AccordionMenu from "../components/ui/Tabs";

const Launch = () => {
  return (
    <>
      <div>
        <div className="flex flex-col text-center">
          <h1 className="font-bold text-[45px] sm:text-[60px]">Fast launch. Fast results.</h1>
          <span className="font-medium  font text-[45px] sm:text-[60px]">Here's how.</span>
        </div>
        <div className="mt-[59px] flex justify-center sm:justify-start">
          <AccordionMenu />
        </div>
      </div>
    </>
  );
};

export default Launch;
