import { NavLink } from "react-router-dom";

export const NavBar = () => {
    const menuItems = [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "Creatures", path: "/creatures" },
        { name: "Contact", path: "/contact" },
    ];
  return (
    <nav className="bg-gray-800 text-white p-4">
      <ul className="flex justify-between max-w-7xl mx-auto">
      {menuItems.map((item) => (
        <li key={item.path}>
          <NavLink 
            to={item.path} 
            className={({ isActive }) => 
              isActive 
                ? "text-blue-400 font-bold" 
                : "hover:text-blue-300 transition-colors"
            }
          >
            {item.name}
          </NavLink>
        </li>
      ))}
    </ul>
    </nav>
  );
};
