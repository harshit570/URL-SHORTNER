import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <main className="bg-purple-100">
      <section className="grid grid-cols-2 h-[50vh]">
      <div className="bg-purple-50 flex flex-col gap-4 justify-center items-center">
      <p className="text-2xl font-bold">
        The best Url shortner
      </p>
      <p className="px-25 flex justify-center items-center text-center">
        we are the most straightforword Url shortner in the world most of url shortner will track you or ask you to give your details for login.we underStand your needs and hence we have created this Url shortner 
      </p>
       <div className="flex gap-3 ">
          <Link href="/Shorten">
            <button className="bg-purple-500 text-white px-4 py-2 rounded shadow-lg">
              Try Now
            </button>
          </Link>
          <Link href="/github">
            <button className="bg-purple-500 text-white px-4 py-2 rounded">
              GitHub
            </button>
          </Link>
        </div>
      </div>
      <div className="bg-red-500 flex justify-start relative">
      <Image  src={"/vector.jpg"} fill={true} alt="url image"/>
      </div>
      </section>
    </main>
  );
}
