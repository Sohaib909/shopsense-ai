
export default function Navbar() {
  return (
    <nav className="w-full bg-gray-200 px-4 py-3 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
        
        <div className="text-xl font-bold text-black">
          ShopSense AI
        </div>

        <div className="flex items-center gap-3 sm:gap-6">
          <h3 className="cursor-pointer text-sm text-black sm:text-base">
            Home
          </h3>

          <h3 className="cursor-pointer text-sm text-black sm:text-base">
            About
          </h3>

          <button className="rounded-lg bg-green-600 px-3 py-2 text-sm font-semibold text-white hover:bg-green-700 sm:px-4 sm:text-base">
            Get Started
          </button>
        </div>

      </div>
    </nav>
  );
}
