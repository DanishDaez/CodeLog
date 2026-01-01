import { useState, useEffect } from "react";

export default function SnippetCard({ title, code, category, date }) {
  const [edit, setEdit] = useState(false);

  // useEffect(() => {
  //   document.body.addEventListener("click", () => {
  //     console.log("Hitting");
  //   });
  // }, []);

  const handleUpdate = () => {
    setEdit(true);
  };
  const handleEditOff = () => {
    setEdit(false);
  };
  return (
    <main className="relative grid max-w-xl pt-10 w-full px-4 bg-zinc-700/30 mx-auto rounded-md ">
      <div className=" absolute top-0 left-0 right-0 flex justify-between w-full">
        <p className="  rounded-br-md border border-white/25 inline-block bg-yellow-400/90 px-4 text-sm text-black font-serif w-fit">
          {category}
        </p>
        <time className="text-[0.8rem] px-1 text-zinc-300 ">{date}</time>
      </div>

      <h1 className=" text-2xl font-mono text-white pb-2 font-semibold ">
        {title}
      </h1>
      {edit ? (
        <textarea className="p-2 max-w-72 min-h-22 text-md font-mono text-white opacity-80 hover:opacity-100  bg-gray-900 border-1 rounded-md">
          {code}
        </textarea>
      ) : (
        <div className="p-2 max-w-72 min-h-22 text-md font-mono text-white opacity-80 hover:opacity-100 hover:cursor-pointer  bg-gray-900 border-1 rounded-md">
          {code}
        </div>
      )}
      <div>
        <div className="flex py-4 text-white justify-between items-center ">
          <button
            onClick={handleUpdate}
            className="px-2 py-1 bg-zinc-600/60 border-2 border-transparent rounded-md hover:border-blue-600/25 hover:cursor-pointer"
          >
            Edit
          </button>
          <button className="px-2 py-1 bg-zinc-600/60 border-2 border-transparent rounded-md hover:border-red-600/80 hover:cursor-pointer">
            Delete
          </button>
        </div>
      </div>
    </main>
  );
}
