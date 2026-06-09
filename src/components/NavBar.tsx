import { NavLink } from "react-router-dom";
import DigimonLogo from "../assets/logo.png";

export const NavBar = () => {
  const menuItems = [
    { name: "Home", path: "/" },
    { name: "Archive", path: "/digimons" },
    //{ name: "About", path: "/about" },
    //{ name: "Contact", path: "/contact" },
  ];
  return (
    <nav className="bg-white text-white p-4">
      <div className="flex justify-between items-center max-w-6xl mx-auto">
        <h1 className="sr-only">Digimon Archive</h1>
        <NavLink to="/">
          <img
            src={DigimonLogo}
            alt="Digimon Logo"
            className="w-auto h-[50px]"
          />
        </NavLink>
        <ul className="flex justify-start max-w-6xl mx-auto gap-12 ">
          {menuItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  isActive
                    ? "text-blue-400 font-bold"
                    : "text-[var(--primary-color)] hover:border-b-2 hover:border-[var(--primary-color)] pb-1"
                }
              >
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};
