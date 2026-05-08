import logo from "@/assets/logo.png";
import Image from "next/image";
import { format } from "date-fns";

const Header = () => {
  return (
    <div className="text-center py-6 md:py-8 space-y-3 md:space-y-4 px-4">
      <Image
        src={logo}
        alt="Logo"
        width={300}
        height={120}
        priority={0}
        className="mx-auto mt-8 md:mt-12 mb-4 md:mb-6 w-48 md:w-64 lg:w-80 h-auto"
      />
      <p className="text-sm md:text-base">Journalism without Borders of Fear</p>
      <p className="text-xs md:text-sm font-mono">{format(new Date(), "EEEE, MMM do, yyyy")}</p>
    </div>
  );
};

export default Header;
