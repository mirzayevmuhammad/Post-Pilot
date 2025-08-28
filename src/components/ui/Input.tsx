interface InputProps {
  placeholder: string;
  type?: string;
  value?: string;
}
const Input = ({value, type, placeholder }: InputProps) => {
  return (
    <>
      <input
        defaultValue={value}
        type={type}
        placeholder={placeholder}
        className="font w-full px-[17px] py-[10px] text-[17px] border-[3px] placeholder:text-[#00938779] text-[#009387] outline-0 border-[#009387] shadow1 rounded-[19px] mb-[17px]"
      />
    </>
  );
};

export default Input;
