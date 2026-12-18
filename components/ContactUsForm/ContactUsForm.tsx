import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import { countriesList } from "@/utils/countries";
import {
  ContactFormData,
  contactFormValidationSchema,
} from "@/utils/contactFormValidationSchema";
import {
  CountryIcon,
  EmailBadgeIcon,
  EmailIcon,
  ErrorIcon,
  MessageIcon,
  NameIcon,
  PhoneIcon,
  SuccessIcon,
} from "@/assets/icons";

import { Button } from "../Button";
import { FormField } from "../FormField";
import SvgIcon from "../SvgIcon";
import styles from "./styles.module.scss";

const ContactUsForm = () => {
  const [loading, setLoading] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [currentCountry, setCurrentCountry] = useState<
    { title: string; value: string } | undefined
  >();

  useEffect(() => {
    if (!submissionResult) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setSubmissionResult(null);
    }, 5000);

    return () => window.clearTimeout(timeoutId);
  }, [submissionResult]);

  const countries = countriesList.map((country) => ({
    title: country.name,
    value: country.country_id,
  }));

  const { register, handleSubmit, formState, reset, setValue } =
    useForm<ContactFormData>({
      defaultValues: {
        name: "",
        emailAddress: "",
        phone: "",
        country: "",
        message: "",
      },
      resolver: yupResolver(contactFormValidationSchema),
    });

  const { errors } = formState;

  const onSubmit = async (data: ContactFormData) => {
    setLoading(true);
    setSubmissionResult(null);

    try {
      const response = await fetch("/api/contact_us_form", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          typeof result.error === "string" && result.error
            ? result.error
            : "Unable to send your message. Please try again.",
        );
      }

      setSubmissionResult({
        type: "success",
        message: "Your message has been sent successfully.",
      });
      reset();
      setCurrentCountry(undefined);
    } catch (error) {
      setSubmissionResult({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Unable to send your message. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
        <div className={styles.heading}>
          <SvgIcon
            size="auto"
            component={<EmailBadgeIcon />}
            className={styles.headingIcon}
          />
          <h1 className={styles.title}>Contact me</h1>
        </div>
        <FormField
          label="* Your name"
          labelId="name-label"
          placeholder="Name"
          icon={<SvgIcon size={1.8} component={<NameIcon />} />}
          name="name"
          register={register}
          error={errors?.name?.message}
        />
        <FormField
          label="* Email address"
          labelId="emailAddress-label"
          placeholder="ex: hantecmarkets@gmail.com"
          icon={<SvgIcon size={1.8} component={<EmailIcon />} />}
          name="emailAddress"
          register={register}
          error={errors?.emailAddress?.message}
        />
        <FormField
          label="* Phone number"
          labelId="phone-label"
          placeholder="ex: +61480011223"
          icon={<SvgIcon size={1.8} component={<PhoneIcon />} />}
          name="phone"
          register={register}
          error={errors?.phone?.message}
        />
        <FormField
          type="select"
          label="* Country"
          labelId="country-label"
          placeholder="ex: Australia"
          icon={<SvgIcon size={1.8} component={<CountryIcon />} />}
          name="country"
          register={register}
          error={errors?.country?.message}
          list={countries}
          selected={currentCountry}
          setSelected={setCurrentCountry}
          onSelect={(value) =>
            setValue("country", String(value), {
              shouldDirty: true,
              shouldValidate: true,
            })
          }
        />
        <FormField
          type="textarea"
          label="* Message"
          labelId="message-label"
          placeholder="Type here"
          icon={<SvgIcon size={1.8} component={<MessageIcon />} />}
          name="message"
          register={register}
          error={errors?.message?.message}
        />
        <Button
          text="Submit"
          type="main"
          size="large"
          className={styles.button}
          loading={loading}
          disabled={Boolean(Object.keys(errors).length)}
        />
        {submissionResult && (
          <div
            className={`${styles.submissionMessage} ${
              submissionResult.type === "success"
                ? styles.successMessage
                : styles.errorMessage
            }`}
            role={submissionResult.type === "error" ? "alert" : "status"}
          >
            <SvgIcon
              size={2.4}
              className={styles.submissionIcon}
              component={
                submissionResult.type === "error" ? (
                  <ErrorIcon />
                ) : (
                  <SuccessIcon />
                )
              }
            />
            <span>{submissionResult.message}</span>
          </div>
        )}
      </form>
    </>
  );
};

export default ContactUsForm;
