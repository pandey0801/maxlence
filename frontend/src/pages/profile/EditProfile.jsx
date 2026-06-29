import { useEffect } from "react";
import { useForm } from "react-hook-form";

import DashboardLayout from "../../layouts/DashboardLayout";
import { getProfile, updateProfile } from "../../services/profile.service";

const EditProfile = () => {

  const {

    register,

    handleSubmit,

    reset,

    formState: { errors }

  } = useForm();

  useEffect(() => {

    fetchProfile();

  }, []);

  const fetchProfile = async () => {

    const res = await getProfile();

    reset({

      name: res.data.user.name,

      email: res.data.user.email,

      role: res.data.user.role

    });

  };

  const onSubmit = async (data) => {

    try {

      await updateProfile({

        name: data.name

      });

      alert("Profile Updated Successfully");

    }

    catch (err) {

      console.log(err);

    }

  };

  return (

    <DashboardLayout>

      <div className="mx-auto max-w-xl rounded-xl bg-white p-8 shadow">

        <h1 className="mb-8 text-center text-3xl font-bold">

          Edit Profile

        </h1>

        <form onSubmit={handleSubmit(onSubmit)}>

          <div className="mb-5">

            <label>Name</label>

            <input

              className="mt-2 w-full rounded border p-3"

              {...register("name", {

                required: "Name is required"

              })}

            />

            <p className="text-red-500">

              {errors.name?.message}

            </p>

          </div>

          <div className="mb-5">

            <label>Email</label>

            <input

              disabled

              className="mt-2 w-full rounded border bg-gray-100 p-3"

              {...register("email")}

            />

          </div>

          <div className="mb-8">

            <label>Role</label>

            <input

              disabled

              className="mt-2 w-full rounded border bg-gray-100 p-3"

              {...register("role")}

            />

          </div>

          <button

            className="w-full rounded bg-blue-600 py-3 text-white"

          >

            Save Changes

          </button>

        </form>

      </div>

    </DashboardLayout>

  );

};

export default EditProfile;
// 