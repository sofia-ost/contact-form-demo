import * as Yup from "yup";

export const contactFormValidationSchema = Yup.object({
  name: Yup.string()
    .trim()
    .max(100, "Name must be 100 characters or fewer")
    .required("Name is required"),
  emailAddress: Yup.string()
    .trim()
    .max(254, "Email address must be 254 characters or fewer")
    .required("Email address is required")
    .email("Please enter a valid email address to continue"),
  phone: Yup.string()
    .trim()
    .max(30, "Phone number must be 30 characters or fewer")
    .required("Phone number is required")
    .matches(
      /^\+?[0-9\s().-]+$/,
      "Enter a valid phone number using digits and common separators",
    )
    .test(
      "phone-digit-count",
      "Phone number must contain between 7 and 15 digits",
      (value) => {
        const digitCount = value?.replace(/\D/g, "").length ?? 0;
        return digitCount >= 7 && digitCount <= 15;
      },
    ),
  country: Yup.string()
    .trim()
    .max(100, "Country selection is invalid")
    .required("Country is required"),
  message: Yup.string()
    .trim()
    .max(5000, "Message must be 5000 characters or fewer")
    .required("Message is required"),
});

export type ContactFormData = Yup.InferType<
  typeof contactFormValidationSchema
>;
