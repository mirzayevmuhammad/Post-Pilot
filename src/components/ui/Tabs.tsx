import { useState } from "react";

const steps = [
  {
    number: "01",
    title: "Segment",
    content: "Group your customers based on behaviors and attributes.",
  },
  {
    number: "02",
    title: "Design",
    content: "Craft beautiful personalized templates with ease.",
  },
  {
    number: "03",
    title: "Send",
    content:
      "One-off announcements or automatically triggered flows. Customers receive their personalized cards within a week.",
  },
  {
    number: "04",
    title: "Convert",
    content: "Measure results and turn engagement into conversion.",
  },
];

export default function AccordionMenu() {
  const [active, setActive] = useState<number | null>(null);

  const handleClick = (index: number) => {
    setActive(active === index ? null : index); // agar ochilgan bo‘lsa yopiladi
  };

  return (
    <div className="bg-[#e9f9f9] p-6 rounded-xl w-[350px]">
      {steps.map((step, index) => (
        <div key={index} className="mb-4">
          <button
            onClick={() => handleClick(index)}
            className="flex items-center gap-3 w-full text-left"
          >
            <div className="flex items-center justify-center mr-[50px]">
              <span
                className={`text-[48px] font-medium font  ${
                  active === index ? "text-[#2db6aa]" : "text-[#77c2b8]"
                }`}
              >
                {step.number}
              </span>
            </div>
            <span
              className={`text-[36px] font-bold  ${
                active === index ? "text-black" : "text-gray-400"
              }`}
            >
              {step.title}
            </span>
          </button>
          {active === index && (
            <div className="ml-12 mt-2 text-gray-600 text-sm leading-relaxed border-l-2 border-gray-300 pl-3">
              {step.content}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
