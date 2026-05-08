import Navbar from "@/components/shared/Navbar";
import { montserrat } from "../layout";
import ThemeToggle from "@/components/shared/Theme";

const AuthLayout = ({ children }) => {
  return (
    <div className={`${montserrat.className}`}>
      <Navbar />
      <ThemeToggle />
      {children}
    </div>
  );
};

export default AuthLayout;
