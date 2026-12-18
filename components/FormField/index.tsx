import classnames from "classnames";
import React, { ReactNode } from "react";
import { UseFormRegister } from "react-hook-form";

import { ContactFormData } from "@/utils/contactFormValidationSchema";

import Dropdown from "../Dropdown";
import styles from "./styles.module.scss";

type InputType = "text" | "textarea" | "select";
type InputStyle = "low" | "normal";

interface IFormFieldProps {
  label?: string;
  labelId?: string;
  placeholder?: string;
  icon?: ReactNode;
  name: keyof ContactFormData;
  register: UseFormRegister<ContactFormData>;
  type?: InputType;
  value?: string;
  error?: string;
  styleView?: InputStyle;
  list?: {
    title: string;
    value: string;
  }[];
  selected?: {
    title: string;
    value: string;
  };
  setSelected?: React.Dispatch<
    React.SetStateAction<
      | {
          title: string;
          value: string;
        }
      | undefined
    >
  >;
  onSelect?: (value: string | number) => void;
  message?: string;
}

export const FormField: React.FC<IFormFieldProps> = ({
  label,
  labelId,
  placeholder,
  icon,
  name,
  register,
  type = "text",
  error = "",
  styleView = "normal",
  list,
  selected,
  setSelected,
  onSelect,
  message,
}) => {
  return (
    <div className={styles.wrapper}>
      <label
        htmlFor={name}
        id={labelId}
        className={classnames("body-xs", styles.label, {
          [styles.errorLabel]: error,
        })}
      >
        {label}
      </label>
      {type !== "select" && (
        <div className={classnames(styles.inputContainer, styles[styleView])}>
          {icon && (
            <span
              className={classnames(styles.inputIcon, {
                [styles.textareaIcon]: type === "textarea",
              })}
              aria-hidden="true"
            >
              {icon}
            </span>
          )}
          {type === "textarea" ? (
            <textarea
              {...register(name)}
              id={name}
              placeholder={placeholder}
              name={name}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? `${name}-message` : undefined}
              className={classnames(
                styles.input,
                { [styles.errorInput]: error },
                styles[styleView],
                styles.textarea,
              )}
              rows={4}
            />
          ) : (
            <input
              {...register(name)}
              id={name}
              type={type}
              name={name}
              placeholder={placeholder}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? `${name}-message` : undefined}
              className={classnames(
                styles.input,
                { [styles.errorInput]: error },
                styles[styleView],
              )}
            />
          )}
        </div>
      )}
      {type === "select" && (
        <Dropdown
          id={name}
          placeholder={placeholder}
          describedBy={error ? `${name}-message` : undefined}
          icon={icon}
          items={list}
          selected={selected}
          setSelected={setSelected}
          onSelect={onSelect}
          invalid={Boolean(error)}
        />
      )}
      {(error || message) && (
        <div
          id={`${name}-message`}
          className={classnames(styles.message, error ? styles.errorText : "")}
          role={error ? "alert" : undefined}
        >
          {error || message}
        </div>
      )}
    </div>
  );
};
