import logo from "@/assets/logo.png";
import Image from "next/image";
import { format } from "date-fns";

const Header = () => {
    return (
        <div className="text-center space-y-2 py-4">
            <Image className="mx-auto" src={logo} width={400} height={100} alt="Logo" />
            <p className="font-semibold">Journalism Without Fear or Favour</p>
            <h2 className="text-xl font-bold">{format(new Date(), "EEEE, MMMM d, yyyy")} </h2>
        </div>
    );
};

export default Header;