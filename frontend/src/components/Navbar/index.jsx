// import { useAuth } from "../../hooks/useAuth";

// const Navbar = () => {

//   const { user } = useAuth();

//   return (

//     <div className="flex items-center justify-between border-b bg-white px-8 py-4 shadow">

//       <h1 className="text-xl font-bold">

//         Dashboard

//       </h1>

//       <div>

//         Welcome,

//         <span className="font-semibold">

//           {" "}

//           {user?.name || "User"}

//         </span>

//       </div>

//     </div>

//   );

// };

// export default Navbar;
// // 

import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { logout } from "../../services/auth.service";

const Navbar = () => {
  const navigate = useNavigate();

  const { user } = useAuth();

  const handleLogout = async () => {
    try {
      const refreshToken = localStorage.getItem("refreshToken");

      if (refreshToken) {
        await logout(refreshToken);
      }
    } catch (err) {
      console.log(err);
    } finally {
      localStorage.clear();
      navigate("/");
    }
  };

  return (
    <div className="flex items-center justify-between border-b bg-white px-8 py-4">

      <h2 className="text-2xl font-bold">
        Dashboard
      </h2>

      <div className="flex items-center gap-5">

        <span>
          Welcome, <b>{user?.name || "User"}</b>
        </span>

        <button
          onClick={handleLogout}
          className="rounded bg-red-500 px-4 py-2 text-white hover:bg-red-600"
        >
          Logout
        </button>

      </div>

    </div>
  );
};

export default Navbar;