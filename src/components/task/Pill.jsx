const Pill = ({ name='Pill', colorClass}) => {
  return (
    <span
      className={`inline-block h-5 whitespace-nowrap rounded-[45px]  px-2.5 text-sm capitalize text-[#F4F5F6] ${colorClass}`}
    >
      {name}
    </span>
  );
};

export default Pill;
