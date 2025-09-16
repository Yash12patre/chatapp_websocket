const AuthImagePattern = ({ title, subtitle }) => {
  return (
    <div className="hidden lg:flex items-center justify-center bg-gradient-to-br from-primary to-secondary p-12">
      <div className="grid grid-cols-4 gap-4 w-[300px]">
        {[...Array(16)].map((_, i) => (
          <div
            key={i}
            className="aspect-square bg-white/10 backdrop-blur-md rounded-lg animate-bounce"
            style={{ animationDelay: `${i * 0.1}s` }}
          ></div>
        ))}
        <div className="col-span-4 mt-8 text-center">
          <h2 className="text-xl font-bold text-white">{title}</h2>
          <p className="text-white/60 text-sm">{subtitle}</p>
        </div>
      </div>
    </div>
  );
};

export default AuthImagePattern;