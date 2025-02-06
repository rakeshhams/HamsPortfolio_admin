import React, { useState } from "react";
import { usePostApiMutation } from "@/store/slices/commonSlice";
import { toast } from "react-toastify";
import { Formik, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import InputField from "../../../../components/ui/form/InputField";
import InputFile from "../../../../components/ui/form/InputFile";
import Switch from "../../../../components/ui/Switch";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

const Create = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [postApi] = usePostApiMutation();

  // Form Validation Schema
  const validationSchema = Yup.object().shape({
    title: Yup.string()
      .required("Title is required")
      .min(3, "Title must be at least 3 characters")
      .max(100, "Title cannot exceed 100 characters"),
    short_title: Yup.string()
      .required("Header Title is required")
      .min(3, "Header Title must be at least 3 characters"),
    button_text: Yup.string()
      .required("Button text is required")
      .max(50, "Button text cannot exceed 50 characters"),
    button_link: Yup.string()
      .required("Button link is required")
      .max(50, "Button text cannot exceed 50 characters"),
    description: Yup.string()
      .required("Description is required")
      .min(10, "Description must be at least 10 characters"),
    image: Yup.mixed()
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
    title: "",
    short_title: "",
    button_text: "",
    button_link: "",
    description: "",
    image: null,
    is_active: true,
  };

  const handleSubmit = async (values, { setSubmitting, setFieldError }) => {
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("title", values.title);
      formData.append("short_title", values.short_title);
      formData.append("button_text", values.button_text);
      formData.append("button_link", values.button_link);
      formData.append("description", values.description);
      formData.append("is_active", values.is_active ? 1 : 0);

      if (values.image) {
        formData.append("image", values.image);
      }

      await postApi({
        end_point: "admin/save-or-update-slider",
        body: formData,
      }).unwrap();

      toast.success("Created successfully!");
      navigate("/");
    } catch (err) {
      console.error("Submission error:", err);
      if (err?.data?.message === "Title already exists") {
        setFieldError("title", err.data.message);
      } else {
        toast.error("Submission failed. Please try again.");
      }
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
        {({ values, setFieldValue, errors, touched }) => (
          <Form className="space-y-6">
            <div className="border border-gray-200 p-6 rounded-md bg-gray-50">
              <div className="grid grid-cols-2 gap-4">
                {/* File Upload */}
                <div className="col-span-2">
                  <InputFile
                    title="Upload Cover Slider"
                    label="Cover Image"
                    name="image"
                    onChange={(event) =>
                      setFieldValue("image", event.target.files[0])
                    }
                  />
                </div>

                {/* Header Title */}
                <div className="col-span-1">
                  <InputField
                    name="short_title"
                    label="Header Title"
                    placeholder="Enter Header Title"
                    required
                  />
                </div>

                {/* Title */}
                <div className="col-span-1">
                  <InputField
                    name="title"
                    label="Title"
                    placeholder="Enter Title"
                    required
                  />
                </div>

                {/* Button Text */}
                <div className="col-span-1">
                  <InputField
                    name="button_text"
                    label="Button Text"
                    placeholder="Enter Button Text"
                    required
                  />
                </div>

                {/* Button Link */}
                <div className="col-span-1">
                  <InputField
                    name="button_link"
                    label="Button Link"
                    placeholder="Enter Button Link"
                    required
                  />
                </div>

                {/* Description */}
                <div className="col-span-2">
                  <label className="block text-gray-800 text-base font-semibold mb-2">
                    Description
                  </label>
                  <ReactQuill
                    theme="snow"
                    value={values.description}
                    onChange={(content) =>
                      setFieldValue("description", content)
                    }
                    className="bg-slate-50"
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
