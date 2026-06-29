import { NavLink } from "react-router-dom";
import { FiHome, FiUsers, FiUser, FiLogOut } from "react-icons/fi";

const Sidebar = () => {

  const menus = [

    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <FiHome />
    },

    {
      name: "Users",
      path: "/users",
      icon: <FiUsers />
    },

    {
      name: "My Profile",
      path: "/profile",
      icon: <FiUser />
    }

  ];

  return (

    <div className="w-64 bg-white shadow">

      <h2 className="border-b p-5 text-2xl font-bold">

        User Management

      </h2>

      <nav className="mt-4">

        {

          menus.map(menu => (

            <NavLink

              key={menu.path}

              to={menu.path}

              className={({ isActive }) =>

                `flex items-center gap-3 px-5 py-3

                                ${isActive

                  ? "bg-blue-600 text-white"

                  : "hover:bg-gray-100"

                }`

              }

            >

              {menu.icon}

              {menu.name}

            </NavLink>

          ))

        }

      </nav>

    </div>

  );

};

export default Sidebar;
// 