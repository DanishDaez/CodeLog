export default function Navbar() {
  return (
    <div className="flex justify-between items-center border-1 m-1 shadow-md bg-gradient-to-r from-red-800 via-red-900 to-slate-100 p-4 rounded-lg ">
      <div className="">
        <h1 className="font-mono font-bold text-3xl text-white">CodeRepo</h1>
      </div>
      <div className="flex gap-[2rem]">
        <a
          className="font-semibold text-white text-gray-200 italic bg-red-800 p-2 rounded-lg"
          href=""
        >
          Signup
        </a>
        <a
          className="font-semibold italic text-gray-200 bg-red-800 p-2 rounded-lg  "
          href=""
        >
          Login
        </a>
      </div>
    </div>
  );
}
