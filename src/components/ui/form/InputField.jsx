import React, { forwardRef } from "react";
import { useField } from "formik";

const InputField = forwardRef(
  ({ label, required, type, error = "", ...props }, ref) => {
    const [field, meta] = useField(props);
    const isError = meta.touched && meta.error;

    return (
      <div>
        {/* Label styling */}
        {label && (
          <label
            htmlFor={props.id || props.name}
            className="block text-gray-800 text-base font-semibold mb-2"
          >
            {label} {required && <span className="text-red-500">*</span>}
          </label>
        )}

        {/* Input field with enhanced styles */}
        <input
          {...field}
          {...props}
          type={type}
          ref={ref}
          className={`appearance-none w-full border rounded-lg py-1 px-4 leading-tight text-base focus:outline-none focus:ring-2 transition-all duration-300 ease-in-out shadow-sm focus:border-blue-500 ${
            isError ? "border-red-500" : "border-gray-300 focus:ring-blue-300"
          }`}
          style={{
            lineHeight: "1", // Ensures sufficient line height for descenders like 'g'
            paddingTop: "0.600rem", // Adjusts for top padding
            paddingBottom: "0.600rem", // Adjusts for bottom padding
          }}
        />

        {/* Error handling */}
        {error && <span className="text-red-500 text-xs">{error}</span>}
        {isError && (
          <span className="text-red-500 text-sm mt-2 block">{meta.error}</span>
        )}
      </div>
    );
  }
);

export default InputField;
