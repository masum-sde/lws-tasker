const Button = ({ name = "Button" ,colorClass,onSmash}) => {
  return (
    <button
      className={`rounded-md  px-3.5 py-2.5 text-sm font-semibold cursor-pointer ${colorClass}`}
      onClick={onSmash}
    >
      {name}
    </button>
  );
};

export default Button;
