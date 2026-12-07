import style from "../component/button.module.css";
const Button = () => {
  const button = [
    "c",
    "1",
    "2",
    "+",
    "3",
    "4",
    "5",
    "-",
    "6",
    "7",
    "*",
    "8",
    "/",
    "=",
    "9",
    "0",
    ".",
  ];
  return (
    <div classnameName={style.buttoncontiner}>
      {button.map((buttonName) => (
        <button classnameName={style.button}> {buttonName}</button>
      ))}
    </div>
  );
};
export default Button;
