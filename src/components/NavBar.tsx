import { NavLink } from "react-router-dom";

export const NavBar = () => {
    const menuItems = [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "Contact", path: "/contact" },
    ];
  return (
    <>
      <ul>
      {menuItems.map((item) => (
        <li key={item.path}>
          <NavLink to={item.path} className={({ isActive }) => (isActive ? "active" : "")}>
            {item.name}
          </NavLink>
        </li>
      ))}
    </ul>
    </>
  );
};
