// import DashboardLayout from "../../layouts/DashboardLayout";

// const Dashboard = () => {

//   return (

//     <DashboardLayout>

//       <h1 className="mb-6 text-3xl font-bold">

//         Dashboard

//       </h1>

//       <div className="grid grid-cols-3 gap-6">

//         <div className="rounded-lg bg-white p-6 shadow">

//           <h3 className="text-lg font-semibold">

//             Total Users

//           </h3>

//           <p className="mt-3 text-4xl font-bold">

//             0

//           </p>

//         </div>

//         <div className="rounded-lg bg-white p-6 shadow">

//           <h3 className="text-lg font-semibold">

//             My Role

//           </h3>

//           <p className="mt-3 text-2xl">

//             User

//           </p>

//         </div>

//         <div className="rounded-lg bg-white p-6 shadow">

//           <h3 className="text-lg font-semibold">

//             Status

//           </h3>

//           <p className="mt-3 text-2xl text-green-600">

//             Active

//           </p>

//         </div>

//       </div>

//     </DashboardLayout>

//   );

// };

// export default Dashboard;
// // 

import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { getUsers } from "../../services/user.service";

const Dashboard = () => {

  const [totalUsers, setTotalUsers] = useState(0);

  useEffect(() => {

    fetchDashboard();

  }, []);

  const fetchDashboard = async () => {

    try {

      const res = await getUsers(1, 100, "");

      setTotalUsers(res.data.totalUsers);

    } catch (err) {

      console.log(err);

    }

  };

  return (

    <DashboardLayout>

      <h1 className="mb-8 text-3xl font-bold">

        Dashboard

      </h1>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

        <div className="rounded-lg bg-white p-6 shadow">

          <h2>Total Users</h2>

          <p className="mt-3 text-4xl font-bold">

            {totalUsers}

          </p>

        </div>

      </div>

    </DashboardLayout>

  );

};

export default Dashboard;