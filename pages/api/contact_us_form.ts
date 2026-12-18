import type { NextApiRequest, NextApiResponse } from "next";
import { ValidationError } from "yup";

import {
  ContactFormData,
  contactFormValidationSchema,
} from "@/utils/contactFormValidationSchema";

type ApiResponse = { success: true } | { error: string };

export default async function contactUsFormHandler(
  req: NextApiRequest,
  res: NextApiResponse<ApiResponse>,
) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  let body: unknown = req.body;

  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: "Invalid JSON request body" });
    }
  }

  let data: ContactFormData;
  try {
    data = await contactFormValidationSchema.validate(body, {
      abortEarly: false,
      stripUnknown: true,
    });
  } catch (error) {
    if (error instanceof ValidationError) {
      return res.status(400).json({ error: error.errors.join(", ") });
    }
    throw error;
  }

  const privateKey = process.env.KLAVIYO_PRIVATE_KEY;

  if (!privateKey) {
    console.error("Klaviyo contact form configuration is missing");
    return res.status(500).json({ error: "Contact form is not configured" });
  }

  try {
    const response = await fetch("https://a.klaviyo.com/api/profile-import", {
      method: "POST",
      headers: {
        Authorization: `Klaviyo-API-Key ${privateKey}`,
        accept: "application/vnd.api+json",
        revision: "2026-10-15",
        "content-type": "application/vnd.api+json",
      },
      body: JSON.stringify({
        data: {
          type: "profile",
          attributes: {
            email: data.emailAddress,
            phone_number: data.phone,
            first_name: data.name,
            properties: {
              contact_country: data.country,
              contact_message: data.message,
            },
          },
        },
      }),
    });

    if (!response.ok) {
      console.error("Klaviyo contact form request failed", {
        status: response.status,
      });
      return res.status(502).json({ error: "Unable to send your message" });
    }

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error("Klaviyo contact form request failed", error);
    return res.status(502).json({ error: "Unable to send your message" });
  }
}
