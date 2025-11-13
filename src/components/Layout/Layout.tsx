import IndustryCalculator from "../IndustryCalculator/IndustryCalculator";
import { Button } from "../ui/button";
import Image from "next/image";

const Layout = () => {
  return (
    <section className="flex">
      <nav className="fixed left-0 top-0 h-screen w-20 p-4 border-r pt-24 bg-white z-10">
        <Button className="w-12 h-12 p-3">
          <Image src="/home.svg" height={36} width={36} alt="Home" />
        </Button>
      </nav>

      <section className="flex-1 ml-20">
        <header className="border-b">
          <h1 className="px-8 py-4 font-bold text-4xl tracking-wide">Augury</h1>
        </header>
        <IndustryCalculator />
      </section>
    </section>
  );
};

export default Layout;
