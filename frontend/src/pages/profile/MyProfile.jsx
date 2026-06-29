import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import DashboardLayout from "../../layouts/DashboardLayout";

import { getProfile } from "../../services/profile.service";

const MyProfile = () => {

  const [user, setUser] = useState(null);

  useEffect(() => {

    fetchProfile();

  }, []);

  const fetchProfile = async () => {

    try {

      const res = await getProfile();

      setUser(res.data.user);

    }

    catch (err) {

      console.log(err);

    }

  };

  if (!user) {

    return <h2>Loading...</h2>;

  }

  return (

    <DashboardLayout>

      <div className="mx-auto max-w-xl rounded-xl bg-white p-8 shadow">

        <h1 className="mb-8 text-center text-3xl font-bold">

          My Profile

        </h1>

        <div className="mb-5 flex justify-center">

          <img

            src={

              user.profileImage ||

              "https://ui-avatars.com/api/?name=" +

              user.name

            }

            className="h-32 w-32 rounded-full"

          />

        </div>

        <div className="space-y-5">

          <div>

            <h4 className="text-gray-500">

              Name

            </h4>

            <p className="text-lg">

              {user.name}

            </p>

          </div>

          <div>

            <h4 className="text-gray-500">

              Email

            </h4>

            <p>

              {user.email}

            </p>

          </div>

          <div>

            <h4 className="text-gray-500">

              Role

            </h4>

            <p>

              {user.role}

            </p>

          </div>

          <div>

            <h4 className="text-gray-500">

              Verified

            </h4>

            <p>

              {user.isVerified

                ? "Yes"

                : "No"}

            </p>

          </div>

        </div>
        <div className="mt-8">

          <Link
            to="/profile/edit"
            className="block w-full rounded-lg bg-blue-600 py-3 text-center font-semibold text-white hover:bg-blue-700"
          >
            Edit Profile
          </Link>

        </div>

      </div>

    </DashboardLayout>

  );

};

export default MyProfile;

// const MyProfile = () => {
//   return (
//     <h1 style={{ fontSize: "40px" }}>
//       My Profile Page
//     </h1>
//   );
// };

// export default MyProfile;