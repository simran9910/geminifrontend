import Footer from "@/Chatboat/components/FooterCh";
import NavbarCh from "@/Chatboat/components/HeaderCh";
import { Outlet } from "react-router-dom";


const UserLayout = () => {
  return (
    <>
      <NavbarCh />
      <Outlet />
      <Footer />
    </>
  );
};

export default UserLayout;
