import NavBar from "@/components/shared/NavBar";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-1  bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1">

        <NavBar />
      </main>
    </div>
  );
}
