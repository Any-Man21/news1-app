import BreakingNews from "@/components/shared/BreakingNews";
import Header from "@/components/shared/Header";
import Navbar from "@/components/shared/Navbar";
import ThemeToggle from "@/components/shared/Theme";

const MainLayout = ({ children }) => {
  return (
    <div>
      <Header />
      <BreakingNews />
      <Navbar />
      <ThemeToggle />
      {children}
    </div>
  );
};

export default MainLayout;
