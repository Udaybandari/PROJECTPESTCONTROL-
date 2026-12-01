
const PestIcon = ({ icon: Icon, size = "text-5xl" }) => {
  return (
    <div className="relative w-28 h-28 flex items-center justify-center mx-auto">
      {/* Pest illustration */}
      <Icon className={`${size} text-black`} />

      {/* Red prohibition circle */}
      <div className="absolute inset-1 rounded-full border-[6px] border-red-600 pointer-events-none">
        {/* Diagonal line */}
        <div className="absolute w-[125%] h-[6px] bg-red-600 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-[-45deg]" />
      </div>
    </div>
  );
};

export default PestIcon;
