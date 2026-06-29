import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";

import Card from "../../components/Card";
import Input from "../../components/Input";
import Button from "../../components/Button";

import { forgotPassword } from "../../services/auth.service";

const ForgotPassword = () => {

  const [loading, setLoading] = useState(false);

  const {

    register,

    handleSubmit,

    formState: { errors }

  } = useForm();

  const onSubmit = async (data) => {

    try {

      setLoading(true);

      const res = await forgotPassword(data);

      alert(res.data.message);

    }

    catch (err) {

      alert(

        err.response?.data?.message ||

        "Something went wrong"

      );

    }

    finally {

      setLoading(false);

    }

  };

  return (

    <div className="flex min-h-screen items-center justify-center bg-gray-100">

      <Card title="Forgot Password">

        <form onSubmit={handleSubmit(onSubmit)}>

          <Input

            label="Email"

            type="email"

            name="email"

            placeholder="Enter Email"

            register={register}

            validation={{

              required: "Email is required"

            }}

            errors={errors}

          />

          <Button loading={loading}>

            Send Reset Link

          </Button>

        </form>

        <div className="mt-5 text-center">

          <Link

            to="/"

            className="text-blue-600"

          >

            Back to Login

          </Link>

        </div>

      </Card>

    </div>

  );

};

export default ForgotPassword;