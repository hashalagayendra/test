import Image from "next/image";
import homeimg from "../public/Rectangle 989.png";

export default function Home() {
  return (
    <div className="flex flex-col w-full max-w-[450px] mx-auto bg-white min-h-screen shadow-2xl relative overflow-hidden">
      <div className="w-full  h-3/5 rounded-4xl max-[400px]:h-1/2 ">
        <Image
          src={homeimg}
          alt="homeimg"
          className="w-full h-full object-cover rounded-b-[30px]"
        />
      </div>
      <div className="w-full flex-1 py-10 px-8 flex flex-col justify-between">
        <div className="flex flex-col gap-4">
          <h1 className="text-[42px] leading-[1.1] font-bold text-gray-900 tracking-tight">
            Find The Best Collections
          </h1>
          <p className="text-[17px] text-gray-500 leading-relaxed max-w-[90%]">
            Get your dream item easily with FashionHub and get other interesting
            offers
          </p>
        </div>
        <div className="flex gap-4 w-full max-[400px]:flex-col">
          <button className="flex-1 py-4 border border-gray-900 rounded-full text-gray-800 font-semibold text-lg hover:bg-gray-50 transition-colors">
            Sign Up
          </button>
          <button className="flex-1 py-4 bg-[#FF7B00] text-white rounded-full font-semibold text-lg hover:bg-[#e66f00] transition-colors shadow-lg shadow-orange-500/20">
            Sign In
          </button>
        </div>
      </div>
    </div>
  );
}
