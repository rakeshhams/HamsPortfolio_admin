import React from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import InputField from "../../components/ui/form/InputField";
import InputFile from "../../components/ui/form/InputFile";
import InputSelect from "../../components/ui/form/InputSelect";
import { usePostApiMutation, useGetApiQuery } from "@/store/slices/commonSlice";
import { toast } from "react-toastify";

const UpdateAdmin = ({ onClose, isEditMode, currentItem }) => {
  console.log(currentItem, "current item");
  const [updateApi] = usePostApiMutation();
  // Fetch categories (folders)
  const { data: roleData } = useGetApiQuery({
    url: "user-management/list/roles/",
  });
  // console.log(roleData, "role data"); 
  const userRole = roleData?.find(r=>r?.role === currentItem.user_role);
  // console.log(userRole, "uer role");
  const initialValues = {
    full_name: currentItem?.full_name || "",
    user_role: userRole?.id || "",
    email: currentItem?.email || "",
    phone_number: currentItem?.phone_number || "",
    designation: currentItem?.designation || "",
    school_name: currentItem?.school_name || "",
    present_address: currentItem?.present_address || "",
    profile_url: null,
  };

  const validationSchema = Yup.object({
    full_name: Yup.string().required("Teacher full name is required"),
    email: Yup.string()
      .email("Invalid email")
      .required("Email address is required"),
      phone_number: Yup.string()
      .required("Contact number is required"),
    designation: Yup.string().required("Designation is required"),
    present_address: Yup.string().required("Address is required"),
  });

  const handleSubmit = async (values, { resetForm }) => {
    const formData = new FormData();
    Object.entries(values).forEach(([key, value]) => {
      if (key !== "user_role" && value !== null && value !== undefined) {
        formData.append(key, value);
      }
    });
  
    try {
      await updateApi({
        end_point: `user-management/change-role/${values.user_role}/${currentItem.id}/`,
        body: formData,
      }).unwrap();
      toast.success("Teacher updated successfully!");
      resetForm();
      onClose();
    } catch (err) {
      console.error("Submission error:", err);
      toast.error("Submission failed. Please try again.");
    }
  };
  

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
      enableReinitialize // Reset form when the component re-renders
    >
      {({ setFieldValue, values }) => (
        <Form>
          <div className="grid grid-cols-2 gap-4">
            <InputField
              label="Admin Full Name"
              name="full_name"
              placeholder="Enter full name"
              required
            />

            <div>
              <InputSelect
                label="User Role"
                name="user_role"
                value={values.user_role} // Ensure the current role is reflected
                options={
                  roleData?.map((roletype) => ({
                    value: roletype.id, // Match the `role` for dynamic change
                    label: roletype.role,
                  })) || []
                }
                required
                className="w-full"
                onChange={(e) => setFieldValue("user_role", e.target.value)} // Handle role selection change
              />
            </div>
            <InputField
              label="Email Address"
              name="email"
              placeholder="Enter email"
              required
            />
            <InputField
              label="Contact Number"
              name="phone_number"
              placeholder="Enter contact number"
              required
            />
            <InputField
              label="Designation"
              name="designation"
              placeholder="Enter designation"
              required
            />
            <InputField
              label="School Name"
              name="school_name"
              placeholder="Enter school name"
            />
            <InputField
              label="Address"
              name="present_address"
              placeholder="Enter address"
              required
            />
            <InputFile
              title="Upload Profile Photo"
              label="Profile Photo"
              name="profile_url"
              onChange={(event) =>
                setFieldValue("profile_url", event.target.files[0])
              }
            />
          </div>
          <div className="flex justify-end mt-6">
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-4 py-2 rounded mr-2"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-blue-500 hover:bg-blue-700 text-white px-4 py-2 rounded"
            >
              Update
            </button>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default UpdateAdmin;
