interface ButtonProps {
  variant: "small" | "medium" | "long";
  buttonClassName?: string;
  children: string;
}
const Button = ({ variant,children, buttonClassName }: ButtonProps) => {
  return (
    <>
      <div>
        <button className={`btn shadow  ${variant} ${buttonClassName}`}>
          {children}
        </button>
      </div>
    </>
  );
};

export default Button;
