"use server";

import { type ContactFormState, contactFormSchema } from "@/lib/schemas";

export async function submitInquiry(
  prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const validatedFields = contactFormSchema.safeParse({
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    message: formData.get("message"),
  });

  if (!validatedFields.success) {
    const { errors } = validatedFields.error;
    return {
      success: false,
      message: "Error: Please check the fields.",
      fields: {
        fullName: (formData.get("fullName") as string) || "",
        email: (formData.get("email") as string) || "",
        message: (formData.get("message") as string) || "",
      },
      issues: errors.map((issue) => issue.path.join(".") + ": " + issue.message),
    };
  }

  // In a real application, you would process the form data here,
  // e.g., send an email or save it to a database.
  console.log("New inquiry:", validatedFields.data);

  return {
    success: true,
    message: "Success! We've received your inquiry and will get back to you soon.",
  };
}
