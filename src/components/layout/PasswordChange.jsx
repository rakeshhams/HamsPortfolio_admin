import React from "react";
import { Formik, Form } from "formik";
import * as yup from "yup";
import ShowHidePasswordInputField from "@/components/ui/ShowHidePasswordInputField";
import Button from "@/components/ui/Button";
import { toast } from "react-toastify";
import { useChangePasswordMutation } from '@/store/slices/authApiSlice';

export function PasswordChange({ onClose }) {
  const [changePassword, { isLoading }] = useChangePasswordMutation();

  // Validation schema for Formik
  const validationSchema = yup.object().shape({
    current_password: yup.string().required("Current password is required"),
    new_password: yup
      .string()
      .min(6, "Password must be at least 6 characters")
      .required("New password is required"),
    confirm_password: yup
      .string()
      .oneOf([yup.ref("new_password"), null], "Passwords must match")
      .required("Confirm password is required"),
  });

  // Handle form submission
  const handleSubmit = async (values, { resetForm }) => {
    try {
      const response = await changePassword(values).unwrap();
      toast.success("Password updated successfully");
      resetForm();
      onClose(); // Close the modal after successful update
    } catch (error) {
      console.error("Password Change Error:", error);
      toast.error(error?.data?.message || "Failed to change password");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div
        className="bg-white w-full max-w-xs md:max-w-md ml-10 md:ml-0  rounded-lg shadow-lg p-6 transform transition-transform duration-500 ease-out"
        style={{ animation: "slideIn 0.5s ease-out forwards" }}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-medium text-[#0A5182]">Change Password</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800 transition"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        <p className="text-sm text-gray-600 mb-6">
          To set a new password, please enter your current password and confirm
          your new password.
        </p>
        <Formik
          initialValues={{
            current_password: "",
            new_password: "",
            confirm_password: "",
          }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form className="space-y-4">
              <ShowHidePasswordInputField
                name="current_password"
                label="Current Password"
                placeholder="Enter your current password"
                required
              />
              <ShowHidePasswordInputField
                name="new_password"
                label="New Password"
                placeholder="Enter your new password"
                required
              />
              <ShowHidePasswordInputField
                name="confirm_password"
                label="Confirm New Password"
                placeholder="Confirm your new password"
                required
              />
              <div className="mt-4">
                <Button
                  type="submit"
                  disabled={isLoading || isSubmitting}
                  className="w-full bg-[#475569] text-white text-sm font-medium py-3 rounded-md hover:bg-[#0A5182] transition"
                >
                  {isLoading || isSubmitting
                    ? "Updating..."
                    : "Update Password"}
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
      <style>
        {`
        @keyframes slideIn {
          from {
            transform: translateY(-100%);
          }
          to {
            transform: translateY(0);
          }
        }
        `}
      </style>
    </div>
  );
}
