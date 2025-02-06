import React from "react";
import { useUpdatedPostNewMutation } from "@/store/slices/commonSlice";
import { toast } from "react-toastify";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import InputField from "../../../../components/ui/form/InputField";
import InputFile from "../../../../components/ui/form/InputFile";
import Switch from "../../../../components/ui/Switch";
// import ReactQuill from "react-quill";
// import "react-quill/dist/quill.snow.css";

const EditSlider = ({ onClose, currentItem }) => {
  const [updatedPostNew, { isLoading }] = useUpdatedPostNewMutation();

  if (!currentItem) return null;

  const validationSchema = Yup.object().shape({
    title: Yup.string(),
    logo: Yup.mixed().nullable(),
  });

  const handleSubmit = async (values, { setSubmitting }) => {
    setSubmitting(true);
    try {
      const formData = {
        id: currentItem.id,
        title: values.title,
        is_active: values.is_active ? 0 : 1,
        logo: values.logo instanceof File ? values.logo : null,
      };

      await updatedPostNew({
        end_point: `admin/client-save-or-update`,
        body: formData,
      }).unwrap();

      toast.success("Updated Successfully!");
      onClose();
    } catch (err) {
      console.error("Update error:", err);
      toast.error("Update failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="px-6 pt-4 pb-10 bg-white rounded-lg shadow-sm">
      <Formik
        initialValues={{
          title: currentItem.title || "",
          image: null,
          is_active: currentItem.is_active === 1,
        }}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ values, setFieldValue }) => (
          <Form className="space-y-6">
            <div className="border border-gray-200 p-6 rounded-md bg-gray-50 grid grid-cols-2 gap-4">
              <div className="gap-2 col-span-2">
                <label className="block text-gray-800 text-base font-semibold mb-2">
                  Current Image
                </label>
                <img
                  src={`${import.meta.env.VITE_MEDIA_URL}/${currentItem.logo}`}
                  alt="Slider"
                  className="w-40 h-20 object-cover rounded-md mb-3"
                />
                <InputFile
                  title="Change Client Logo"
                  label="Upload New Logo"
                  name="logo"
                  onChange={(event) =>
                    setFieldValue("logo", event.target.files[0])
                  }
                />
              </div>

              <div className="col-span-1 flex items-center justify-start gap-2">
                <label className="text-gray-800 text-base font-semibold">
                  Status
                </label>
                <Switch
                  id="is_active"
                  checked={Boolean(values.is_active)}
                  onChange={() => setFieldValue("is_active", !values.is_active)}
                />
              </div>

              <div className="mt-6 flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="bg-gray-100 text-blue-600 px-6 py-2 font-semibold rounded-md"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-6 py-2 font-semibold rounded-md"
                >
                  {isLoading ? "Updating..." : "Update"}
                </button>
              </div>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default EditSlider;
