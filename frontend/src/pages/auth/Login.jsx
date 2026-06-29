import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

import Card from "../../components/Card";
import Input from "../../components/Input";
import Button from "../../components/Button";

import { login } from "../../services/auth.service";
import { useAuth } from "../../hooks/useAuth";

const Login = () => {

  const navigate = useNavigate();

  const { login: loginContext } = useAuth();

  const [loading, setLoading] = useState(false);

  const {

    register,

    handleSubmit,

    formState: { errors }

  } = useForm();

  const onSubmit = async (data) => {
    console.log("Submitting:", data);

    try {
      setLoading(true);

      const response = await login(data);

      console.log("API Response:", response);

      // const { accessToken, user } = response.data;

      const { accessToken, refreshToken, user } = response.data;

      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("refreshToken", refreshToken);
      localStorage.setItem("user", JSON.stringify(user));

      loginContext(accessToken, user);

      navigate("/dashboard");

    } catch (error) {
      console.log("Full Error:", error);

      console.log("Response:", error.response);

      console.log("Data:", error.response?.data);

      console.log("Status:", error.response?.status);

      alert(error.response?.data?.message || "Login Failed");

    } finally {
      setLoading(false);
    }
  };

  // const onSubmit = async (data) => {
  //   try {
  //     setLoading(true);
  //     const response = await login(data);
  //     const {
  //       accessToken,
  //       user
  //     } = response.data;
  //     loginContext(accessToken, user);
  //     navigate("/dashboard");
  //   } catch (error) {
  //     alert(
  //       error.response?.data?.message ||
  //       "Login Failed"
  //     );
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  return (

    <div className="flex min-h-screen items-center justify-center bg-gray-100">

      <Card title="Login">

        <form onSubmit={handleSubmit(onSubmit)}>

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

          <Button loading={loading}>

            Login

          </Button>

        </form>

        <div className="mt-5 flex justify-between">

          <Link
            to="/forgot-password"
            className="text-blue-600"
          >

            Forgot Password?

          </Link>

          <Link
            to="/register"
            className="text-blue-600"
          >

            Register

          </Link>

        </div>

      </Card>

    </div>

  );

};

export default Login;

// chnage