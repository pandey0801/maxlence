import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useSearchParams } from "react-router-dom";

import Card from "../../components/Card";
import Input from "../../components/Input";
import Button from "../../components/Button";

import { resetPassword } from "../../services/auth.service";

const ResetPassword = () => {

  const navigate = useNavigate();

  const [searchParams] = useSearchParams();

  const token = searchParams.get("token");

  const [loading, setLoading] = useState(false);

  const {

    register,

    handleSubmit,

    watch,

    formState: { errors }

  } = useForm();

  const onSubmit = async (data) => {

    try {

      setLoading(true);

      await resetPassword({

        token,

        password: data.password

      });

      alert("Password Reset Successfully");

      navigate("/");

    }

    catch (err) {

      alert(

        err.response?.data?.message ||

        "Reset Failed"

      );

    }

    finally {

      setLoading(false);

    }

  };

  return (

    <div className="flex min-h-screen items-center justify-center bg-gray-100">

      <Card title="Reset Password">

        <form onSubmit={handleSubmit(onSubmit)}>

          <Input

            label="New Password"

            type="password"

            name="password"

            register={register}

            validation={{

              required: "Password Required",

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

            name="confirmPassword"

            register={register}

            validation={{

              validate: value =>

                value === watch("password") ||

                "Passwords do not match"

            }}

            errors={errors}

          />

          <Button loading={loading}>

            Reset Password

          </Button>

        </form>

      </Card>

    </div>

  );

};

export default ResetPassword;