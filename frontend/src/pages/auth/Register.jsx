import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

import Card from "../../components/Card";
import Input from "../../components/Input";
import Button from "../../components/Button";

import { register as registerUser } from "../../services/auth.service";

const Register = () => {

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const {

    register,

    handleSubmit,

    watch,

    formState: { errors }

  } = useForm();

  const password = watch("password");

  const onSubmit = async (data) => {

    try {

      setLoading(true);

      delete data.confirmPassword;

      await registerUser(data);

      alert("Registration Successful. Please verify your email.");

      navigate("/");

    } catch (error) {

      alert(

        error.response?.data?.message ||

        "Registration Failed"

      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="flex min-h-screen items-center justify-center bg-gray-100">

      <Card title="Register">

        <form onSubmit={handleSubmit(onSubmit)}>

          <Input
            label="Name"
            placeholder="Enter Name"
            name="name"
            register={register}
            validation={{
              required: "Name is required"
            }}
            errors={errors}
          />

          <Input
            label="Email"
            type="email"
            placeholder="Enter Email"
            name="email"
            register={register}
            validation={{
              required: "Email is required"
            }}
            errors={errors}
          />

          <Input
            label="Password"
            type="password"
            placeholder="Enter Password"
            name="password"
            register={register}
            validation={{
              required: "Password is required",
              minLength: {
                value: 8,
                message: "Minimum 8 characters"
              }
            }}
            errors={errors}
          />

          <Input
            label="Confirm Password"
            type="password"
            placeholder="Confirm Password"
            name="confirmPassword"
            register={register}
            validation={{
              required: "Confirm Password is required",
              validate: value =>
                value === password ||

                "Passwords do not match"
            }}
            errors={errors}
          />

          <Button loading={loading}>

            Register

          </Button>

        </form>

        <div className="mt-5 text-center">

          <Link
            to="/"
            className="text-blue-600"
          >

            Already have an account?

          </Link>

        </div>

      </Card>

    </div>

  );

};

export default Register;
// new