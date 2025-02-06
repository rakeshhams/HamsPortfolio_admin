// import React from "react";
// import { useUpdatedPostNewMutation } from "@/store/slices/commonSlice";
// import { toast } from "react-toastify";
// import { Formik, Form } from "formik";
// import * as Yup from "yup";
// import InputField from "../../../../components/ui/form/InputField";
// import InputFile from "../../../../components/ui/form/InputFile";
// import Switch from "../../../../components/ui/Switch";
// import ReactQuill from "react-quill";
// import "react-quill/dist/quill.snow.css";

// const EditSlider = ({ onClose, currentItem }) => {
//   const [updatedPostNew, { isLoading }] = useUpdatedPostNewMutation();

//   if (!currentItem) return null;

//   const validationSchema = Yup.object().shape({
//     // title: Yup.string()
//     //   .required("Title is required")
//     //   .min(3, "Title must be at least 3 characters")
//     //   .max(100, "Title cannot exceed 100 characters"),
//     // short_title: Yup.string()
//     //   .required("Header Title is required")
//     //   .min(3, "Header Title must be at least 3 characters"),
//     // button_text: Yup.string()
//     //   .required("Button text is required")
//     //   .max(50, "Button text cannot exceed 50 characters"),
//     // button_link: Yup.string()
//     //   .required("Button link is required")
//     //   .max(50, "Button text cannot exceed 50 characters"),
//     // description: Yup.string()
//     //   .required("Description is required")
//     //   .min(10, "Description must be at least 10 characters"),
//     image: Yup.mixed().nullable(),
//   });

//   const handleSubmit = async (values, { setSubmitting }) => {
//     setSubmitting(true);
//     try {
//       const formData = {
//         id: currentItem.id,
//         logo: values.logo instanceof File ? values.logo : null,
//       };

//       await updatedPostNew({
//         end_point: `admin/slider-feature-save-or-update`,
//         body: formData,
//       }).unwrap();

//       toast.success("Slider updated successfully!");
//       onClose();
//     } catch (err) {
//       console.error("Update error:", err);
//       toast.error("Update failed. Please try again.");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <div className="px-6 pt-4 pb-10 bg-white rounded-lg shadow-sm">
//       <Formik
//         initialValues={{
//           logo: null,
//         }}
//         validationSchema={validationSchema}
//         onSubmit={handleSubmit}
//       >
//         {({ values, setFieldValue }) => (
//           <Form className="space-y-6">
//             <div className="border border-gray-200 p-6 rounded-md bg-gray-50 grid grid-cols-2 gap-4">
//               <div className="gap-2 col-span-2">
//                 <label className="block text-gray-800 text-base font-semibold mb-2">
//                   Current Logo
//                 </label>
//                 <img
//                   src={`${import.meta.env.VITE_MEDIA_URL}/${currentItem.logo}`}
//                   alt="Slider"
//                   className="w-40 h-20 object-cover rounded-md mb-3"
//                 />
//                 <InputFile
//                   title="Change Cover Image"
//                   label="Upload New Image"
//                   name="logo"
//                   onChange={(event) =>
//                     setFieldValue("logo", event.target.files[0])
//                   }
//                 />
//               </div>

//               <div className="mt-6 flex justify-end space-x-4">
//                 <button
//                   type="button"
//                   onClick={onClose}
//                   className="bg-gray-100 text-blue-600 px-6 py-2 font-semibold rounded-md"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="bg-blue-600 text-white px-6 py-2 font-semibold rounded-md"
//                 >
//                   {isLoading ? "Updating..." : "Update"}
//                 </button>
//               </div>
//             </div>
//           </Form>
//         )}
//       </Formik>
//     </div>
//   );
// };

// export default EditSlider;

// import React from "react";
// import { useUpdatedPostNewMutation } from "@/store/slices/commonSlice";
// import { toast } from "react-toastify";
// import { Formik, Form } from "formik";
// import * as Yup from "yup";
// import InputFile from "../../../../components/ui/form/InputFile";

// const EditSlider = ({ onClose, currentItem }) => {
//   const [updatedPostNew, { isLoading }] = useUpdatedPostNewMutation();

//   if (!currentItem) return null;

//   const validationSchema = Yup.object().shape({
//     logo: Yup.mixed().required("Please upload a logo"),
//   });

//   const handleSubmit = async (values, { setSubmitting }) => {
//     setSubmitting(true);
//     try {
//       const formData = new FormData();
//       formData.append("logo", values.logo);
//       formData.append("title_one", "a");
//       formData.append("title_two", "a");
//       formData.append("title_three", "a");
//       formData.append("title_four", "a");

//       await updatedPostNew({
//         end_point: `admin/slider-feature-save-or-update`, // ✅ No ID Needed
//         body: formData,
//       }).unwrap();

//       toast.success("Logo updated successfully!");
//       onClose();
//     } catch (err) {
//       console.error("Update error:", err);
//       toast.error("Update failed. Please try again.");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <div className="px-6 pt-4 pb-10 bg-white rounded-lg shadow-sm">
//       <Formik
//         initialValues={{
//           logo: null,
//         }}
//         validationSchema={validationSchema}
//         onSubmit={handleSubmit}
//       >
//         {({ values, setFieldValue }) => (
//           <Form className="space-y-6">
//             <div className="border border-gray-200 p-6 rounded-md bg-gray-50">
//               <label className="block text-gray-800 text-base font-semibold mb-2">
//                 Current Logo
//               </label>
//               <div className="flex justify-center">
//                 <img
//                   src={`${import.meta.env.VITE_MEDIA_URL}/${currentItem.logo}`}
//                   alt="Logo"
//                   className="w-40 h-20 object-cover rounded-md mb-3"
//                 />
//               </div>
//               <InputFile
//                 title="Change Logo"
//                 label="Upload New Logo"
//                 name="logo"
//                 onChange={(event) =>
//                   setFieldValue("logo", event.target.files[0])
//                 }
//               />

//               <div className="mt-6 flex justify-end space-x-4">
//                 <button
//                   type="button"
//                   onClick={onClose}
//                   className="bg-gray-100 text-blue-600 px-6 py-2 font-semibold rounded-md"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className={`px-6 py-2 font-semibold rounded-md ${
//                     isLoading
//                       ? "bg-gray-300 text-gray-700 cursor-not-allowed"
//                       : "bg-blue-600 text-white hover:bg-blue-700"
//                   }`}
//                   disabled={isLoading}
//                 >
//                   {isLoading ? "Updating..." : "Update"}
//                 </button>
//               </div>
//             </div>
//           </Form>
//         )}
//       </Formik>
//     </div>
//   );
// };

// export default EditSlider;

// import React from "react";
// import { useUpdatedPostNewMutation } from "@/store/slices/commonSlice";
// import { toast } from "react-toastify";
// import { Formik, Form } from "formik";
// import * as Yup from "yup";
// import InputFile from "../../../../components/ui/form/InputFile";

// const EditSlider = ({ onClose, currentItem }) => {
//   const [updatedPostNew, { isLoading }] = useUpdatedPostNewMutation();

//   if (!currentItem) return null;

//   const validationSchema = Yup.object().shape({
//     // logo: Yup.mixed().required("Please upload a logo"),
//     logo: Yup.mixed().nullable(),
//   });

//   const handleSubmit = async (values, { setSubmitting }) => {
//     setSubmitting(true);
//     try {
//       const formData = new FormData();
//       // formData.append("logo", values.logo);
//       // image: values.image instanceof File ? values.image : null,

//       image: null,
//         // ✅ Send only `title_one` automatically
//         formData.append("title_one", "a");
//       formData.append("title_two", "a");
//       formData.append("title_three", "a");
//       formData.append("title_four", "a");

//       await updatedPostNew({
//         end_point: `admin/slider-feature-save-or-update`,
//         body: formData,
//       }).unwrap();

//       toast.success("Logo updated successfully!");
//       onClose();
//     } catch (err) {
//       console.error("Update error:", err);
//       toast.error(err?.data?.message || "Update failed. Please try again.");
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <div className="px-6 pt-4 pb-10 bg-white rounded-lg shadow-sm">
//       <Formik
//         initialValues={{
//           logo: null,
//         }}
//         validationSchema={validationSchema}
//         onSubmit={handleSubmit}
//       >
//         {({ values, setFieldValue }) => (
//           <Form className="space-y-6">
//             <div className="border border-gray-200 p-6 rounded-md bg-gray-50">
//               <label className="block text-gray-800 text-base font-semibold mb-2">
//                 Current Logo
//               </label>
//               <div className="flex justify-center">
//                 <img
//                   src={`${import.meta.env.VITE_MEDIA_URL}/${currentItem.logo}`}
//                   alt="Logo"
//                   className="w-40 h-20 object-cover rounded-md mb-3"
//                 />
//               </div>
//               <InputFile
//                 title="Change Logo"
//                 label="Upload New Logo"
//                 name="logo"
//                 onChange={(event) =>
//                   setFieldValue("logo", event.target.files[0])
//                 }
//               />

//               <div className="mt-6 flex justify-end space-x-4">
//                 <button
//                   type="button"
//                   onClick={onClose}
//                   className="bg-gray-100 text-blue-600 px-6 py-2 font-semibold rounded-md"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className={`px-6 py-2 font-semibold rounded-md ${
//                     isLoading
//                       ? "bg-gray-300 text-gray-700 cursor-not-allowed"
//                       : "bg-blue-600 text-white hover:bg-blue-700"
//                   }`}
//                   disabled={isLoading}
//                 >
//                   {isLoading ? "Updating..." : "Update"}
//                 </button>
//               </div>
//             </div>
//           </Form>
//         )}
//       </Formik>
//     </div>
//   );
// };

// export default EditSlider;

import React from "react";
import { useUpdatedPostNewMutation } from "@/store/slices/commonSlice";
import { toast } from "react-toastify";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import InputFile from "../../../../components/ui/form/InputFile";

const EditSlider = ({ onClose, currentItem }) => {
  const [updatedPostNew, { isLoading }] = useUpdatedPostNewMutation();

  if (!currentItem) return null;

  const validationSchema = Yup.object().shape({
    logo: Yup.mixed().nullable(), // ✅ Logo is optional now
  });

  const handleSubmit = async (values, { setSubmitting }) => {
    setSubmitting(true);
    try {
      const formData = new FormData();

      // ✅ Append image only if uploaded
      if (values.logo instanceof File) {
        formData.append("logo", values.logo);
      }

      // ✅ Required `title_one="a"` sent automatically
      formData.append("title_one", "a");
      formData.append("title_two", "a");
      formData.append("title_three", "a");
      formData.append("title_four", "a");

      await updatedPostNew({
        end_point: `admin/slider-feature-save-or-update`,
        body: formData,
      }).unwrap();

      toast.success("Logo updated successfully!");
      onClose();
    } catch (err) {
      console.error("Update error:", err);
      toast.error(err?.data?.message || "Update failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="px-6 pt-4 pb-10 bg-white rounded-lg shadow-sm">
      <Formik
        initialValues={{
          logo: null,
        }}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ values, setFieldValue }) => (
          <Form className="space-y-6">
            <div className="border border-gray-200 p-6 rounded-md bg-gray-50">
              <label className="block text-gray-800 text-base font-semibold mb-2">
                Current Logo
              </label>
              <div className="flex justify-center">
                {currentItem.logo && (
                  <img
                    src={`${import.meta.env.VITE_MEDIA_URL}/${
                      currentItem.logo
                    }`}
                    alt="Logo"
                    className="w-40 h-20 object-cover rounded-md mb-3"
                  />
                )}
              </div>

              <InputFile
                title="Change Logo"
                label="Upload New Logo"
                name="logo"
                onChange={(event) =>
                  setFieldValue("logo", event.target.files[0])
                }
              />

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
                  className={`px-6 py-2 font-semibold rounded-md ${
                    isLoading
                      ? "bg-gray-300 text-gray-700 cursor-not-allowed"
                      : "bg-blue-600 text-white hover:bg-blue-700"
                  }`}
                  disabled={isLoading}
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
