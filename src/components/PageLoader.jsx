
const PageLoader = () => {
  return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 border-4  border-gray-200 border-t-[#273a6e] rounded-full animate-spin" />

        <p className="text-gray-500 text-sm">
          Loading...
        </p>
      </div>
    </div>
  );
};

export default PageLoader;
