# Contact form demo

A Next.js contact form that validates submissions and creates or updates a
Klaviyo profile through a server-side API route.

**Stack:** Next.js, TypeScript, react-hook-form, Yup, SCSS, Klaviyo API

![Contact form screenshot](./public/contact-form.png)

This is a demo project; sending submissions requires your own Klaviyo private
API key.

## Getting started

Install dependencies and configure the required environment variables:

```bash
npm install
cp .env.example .env.local
```

Set `KLAVIYO_PRIVATE_KEY` in `.env.local` with the `profiles:write` scope.

Run the development server:

```bash
npm run dev
```

The form submits to `POST /api/contact_us_form`. The route validates the request
on the server before sending it to Klaviyo's Create or Update Profile endpoint.
Contacts are identified by email and are not added to a list or subscribed to
marketing messages. The name, phone number, country, and message are saved to
the profile.

## Checks

```bash
npm run lint
npm run build
```
