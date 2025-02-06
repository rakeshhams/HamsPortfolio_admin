import React, { useState } from "react";
import Icon from "@/components/ui/Icon";
import InputField from "./form/InputField";

const ShowHidePasswordInputField = ({ name, label, placeholder, required }) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="relative">
      <InputField
        name={name}
        label={label}
        type={showPassword ? "text" : "password"}
        placeholder={placeholder}
        required={required}
      />
      <span
        className="absolute right-3 top-10 cursor-pointer"
        onClick={() => setShowPassword(!showPassword)}
      >
        <Icon
          icon={showPassword ? "mdi:eye-off-outline" : "mdi:eye-outline"}
          className="text-gray-500"
          width={20}
          height={20}
        />
      </span>
    </div>
  );
};

export default ShowHidePasswordInputField;