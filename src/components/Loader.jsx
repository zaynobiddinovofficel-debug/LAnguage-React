export default function Loader() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A2540]/90 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-6">
        <div className="relative">
          <div className="w-16 h-16 rounded-full border-4 border-[#1E3A5F]"></div>
          <div className="absolute inset-0 w-16 h-16 rounded-full border-4 border-t-[#00BFFF] border-r-transparent border-b-transparent border-l-transparent animate-spin shadow-[0_0_20px_#00BFFF]"></div>
        </div>
        <p className="text-[#C7DDEB] tracking-widest uppercase text-sm">
          Loading Product...
        </p>
      </div>
    </div>
  );
}
