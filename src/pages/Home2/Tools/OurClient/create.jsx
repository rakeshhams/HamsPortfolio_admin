import React, { useState } from "react";
import { usePostApiMutation } from "@/store/slices/commonSlice";
import { toast } from "react-toastify";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import InputFile from "../../../../components/ui/form/InputFile";
import Switch from "../../../../components/ui/Switch";

const Create = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [postApi] = usePostApiMutation();

  // Form Validation Schema
  const validationSchema = Yup.object().shape({
    logo: Yup.mixed()
      .required("Cover image is required")
      .test(
        "fileType",
        "Only JPG, JPEG, PNG files are allowed",
        (value) =>
          value && ["image/jpeg", "image/jpg", "image/png"].includes(value.type)
      )
      .test(
        "fileSize",
        "File size must be less than 3MB",
        (value) => value && value.size <= 3 * 1024 * 1024
      ),
  });

  const initialValues = {
    logo: null,
    is_active: true,
  };

  const handleSubmit = async (values, { setSubmitting }) => {
    setSubmitting(true);
    try {
      const formData = new FormData();

      formData.append("title", "Default Title");
      formData.append("is_active", values.is_active ? 1 : 0);

      if (values.logo) {
        formData.append("logo", values.logo);
      }

      await postApi({
        end_point: "admin/client-save-or-update",
        body: formData,
      }).unwrap();

      toast.success("Created successfully!");
      navigate("/");
    } catch (err) {
      console.error("Submission error:", err);
      toast.error("Submission failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="px-6 pt-4 pb-10 bg-white rounded-lg shadow-sm">
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ values, setFieldValue }) => (
          <Form className="space-y-6">
            <div className="border border-gray-200 p-6 rounded-md bg-gray-50">
              <div className="grid grid-cols-2 gap-4">
                {/* File Upload */}
                <div className="col-span-2">
                  <InputFile
                    title="Upload Client Logo"
                    label="Logo"
                    name="logo"
                    onChange={(event) =>
                      setFieldValue("logo", event.target.files[0])
                    }
                  />
                </div>

                {/* Toggle Switch for Active Status */}
                <div className="col-span-1 flex items-center justify-start gap-2">
                  <label className="text-gray-800 text-base font-semibold">
                    Status
                  </label>
                  <Switch
                    id="is_active"
                    value={values.is_active}
                    onChange={() =>
                      setFieldValue("is_active", !values.is_active)
                    }
                  />
                </div>
              </div>

              {/* Buttons */}
              <div className="mt-6 flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={() => navigate("/")}
                  className="bg-white text-blue-600 border border-blue-600 px-6 py-2 font-semibold text-sm rounded-md hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className={`px-6 py-2 font-semibold text-sm rounded-md transition-all ${
                    isSubmitting
                      ? "bg-gray-300 text-gray-700 cursor-not-allowed"
                      : "bg-blue-600 text-white hover:bg-blue-700"
                  }`}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Creating..." : "Create"}
                </button>
              </div>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default Create;
