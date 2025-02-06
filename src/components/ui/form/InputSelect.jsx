import React from "react";
import Select from "react-select";
import { useField, ErrorMessage } from "formik";

const InputSelect = ({
  label,
  options = [],
  valueKey = "value",
  labelKey = "label",
  placeholder,
  onRoleSelect,
  className,
  isClearable,
  onlyLabel,
  required,
  isDisabled,
  ...props
}) => {
  const [field, , helpers] = useField(props);

  const handleChange = (selectedOption) => {
    if (!selectedOption) {
      // Clear the field value in Formik when cleared in react-select
      helpers.setValue("");
      if (typeof onRoleSelect === "function") {
        onRoleSelect("");
      }
    } else {
      // Set the field value normally
      if (onlyLabel) {
        helpers.setValue(selectedOption.label);
      } else {
        helpers.setValue(selectedOption.value);
      }
      if (typeof onRoleSelect === "function") {
        onRoleSelect(onlyLabel ? selectedOption.label : selectedOption.value);
      }
    }
  };

  const formattedOptions = options?.map((option) => ({
    value: option[valueKey],
    label: option[labelKey],
  }));

  // Custom styles for react-select
  const customStyles = {
    control: (base, state) => ({
      ...base,
      backgroundColor: isDisabled ? "#f1f5f6" : "#fff",
      borderColor: state.isFocused ? "#93c5fd" : "#d1d5db",
      boxShadow: state.isFocused
        ? "0 0 0 2px rgba(96,165,250,0.5)"
        : "none",
      borderRadius: "0.375rem",
      transition: "all 0.2s ease-in-out",
      "&:hover": {
        borderColor: "#93c5fd",
      },
      pointerEvents: isDisabled ? "none" : "auto",
    }),
    singleValue: (base) => ({
      ...base,
      color: isDisabled ? "text-slate-950 font-medium" : base.color,
    }),
    menu: (base) => ({
      ...base,
      borderRadius: "0.375rem",
      zIndex: 20, // Increased z-index to ensure it's on top of other elements
      maxHeight: "200px",
      overflowY: "auto",
      position: "absolute", // Ensure it does not overlap content
      top: "100%", // Align the dropdown correctly
      width: "100%", // Make sure the dropdown matches the width of the select input
    }),
    menuList: (base) => ({
      ...base,
      padding: 0,
      margin: 0,
      maxHeight: "200px",
      overflowY: "auto",
    }),
  };
  
  return (
    <div className={className}>
      <label
        className="block text-gray-700 text-base font-medium mb-2"
        htmlFor={props.id || props.name}
      >
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <Select
        value={formattedOptions.find((opt) => opt.value === field.value) || null}
        options={formattedOptions}
        isClearable={isClearable}
        onChange={handleChange}
        onBlur={() => helpers.setTouched(true)}
        placeholder={placeholder}
        styles={customStyles}
        isDisabled={isDisabled}
      />
      <ErrorMessage name={props.name}>
        {(msg) => <div className="text-red-500 text-sm mt-2">{msg}</div>}
      </ErrorMessage>
    </div>
  );
};

export default InputSelect;
