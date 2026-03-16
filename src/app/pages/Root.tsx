import { Outlet } from "react-router";
import { Header } from "../components/Header";

export default function Root() {
  return (
    <div className="min-h-screen bg-[#0a1628]">
      <Header />
      <Outlet />
    </div>
  );
}
