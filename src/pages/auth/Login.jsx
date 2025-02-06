import React, { useState } from "react";
import { Formik, Form } from "formik";
import * as yup from "yup";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import InputField from "../../components/ui/form/InputField";
import { Icon } from "@iconify/react";
import { useLoginMutation } from "../../store/slices/authApiSlice";
import { setUser, setToken } from "../../store/slices/authSlice";
import HamsIcon from "../../assets/HAMS/HAMSGarmentsLtd.svg";

const schema = yup.object({
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup.string().required("Password is required"),
});

const LoginForm = () => {
  const [login, { isLoading }] = useLoginMutation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = async (values, { setSubmitting }) => {
    try {
      const response = await login(values);
      if (response.error) throw new Error(response.error.data.message);

      const userData = response?.data;
      if (!userData?.token) throw new Error("Invalid credentials");

      dispatch(setUser(userData));
      dispatch(setToken(userData.token));

      localStorage.setItem("user", JSON.stringify(userData));
      localStorage.setItem("hams_token", userData.token);

      toast.success("Login Successful");
      navigate("/home");
    } catch (error) {
      toast.error(error.message || "Login failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-cover bg-center">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md mx-auto">
        <div className="text-center py-5 flex flex-col items-center">
          <div className="w-36 h-14 flex items-center justify-center">
            <img
              src={HamsIcon}
              alt="HAMS Logo"
              className="w-full h-full object-contain"
            />
          </div>

          {/* <h6 className="text-[#0771B7] font-medium text-2xl">Sign in</h6> */}
        </div>

        <Formik
          initialValues={{ email: "", password: "" }}
          validationSchema={schema}
          onSubmit={onSubmit}
        >
          {({ isSubmitting }) => (
            <Form className="space-y-4">
              <InputField
                name="email"
                label="Email"
                type="email"
                placeholder="Enter your email"
                required
              />
              <div className="relative">
                <InputField
                  name="password"
                  label="Password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  required
                />
                <span
                  className="absolute right-3 top-10 cursor-pointer"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <Icon
                    icon={
                      showPassword ? "mdi:eye-off-outline" : "mdi:eye-outline"
                    }
                    className="text-gray-500"
                    width={20}
                    height={20}
                  />
                </span>
              </div>
              <button
                type="submit"
                disabled={isLoading || isSubmitting}
                className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-md transition-colors"
              >
                {isLoading || isSubmitting ? "Please wait..." : "Log In"}
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default LoginForm;
