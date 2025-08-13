const Button = ({ name = "Button" ,colorClass}) => {
  return (
    <button
      className={`rounded-md  px-3.5 py-2.5 text-sm font-semibold ${colorClass}`}
    >
      {name}
    </button>
  );
};

export default Button;
