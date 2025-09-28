"use client";

import { useEffect, useRef } from "react";
import { useFormStatus, useFormState } from "react-dom";
import { useToast } from "@/hooks/use-toast";
import { submitInquiry } from "@/app/actions";
import { type ContactFormState } from "@/lib/schemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full green-button">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Submitting...
        </>
      ) : (
        "Submit Inquiry"
      )}
    </Button>
  );
}

const initialState: ContactFormState = {
  message: "",
  success: false,
};

export default function ContactForm() {
  const [state, formAction] = useFormState(submitInquiry, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message) {
      if (state.success) {
        toast({
          title: "Inquiry Sent!",
          description: state.message,
          variant: "default",
        });
        formRef.current?.reset();
      } else if (state.issues) {
        toast({
          title: "Validation Error",
          description: state.message,
          variant: "destructive",
        });
      } else {
        toast({
          title: "Submission Error",
          description: state.message,
          variant: "destructive",
        });
      }
    }
  }, [state, toast]);
  
  const getIssue = (fieldName: string) => state.issues?.find(issue => issue.startsWith(fieldName))?.replace(`${fieldName}: `, '');


  return (
    <Card className="card-modern">
      <CardHeader>
        <CardTitle>Contact Form</CardTitle>
      </CardHeader>
      <CardContent>
        <form ref={formRef} action={formAction} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="fullName">Full Name</Label>
            <Input id="fullName" name="fullName" placeholder="John Doe" required />
             {getIssue('fullName') && <p className="text-sm font-medium text-destructive">{getIssue('fullName')}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input id="email" name="email" type="email" placeholder="you@example.com" required />
            {getIssue('email') && <p className="text-sm font-medium text-destructive">{getIssue('email')}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">Your Message</Label>
            <Textarea
              id="message"
              name="message"
              placeholder="Please describe your security needs."
              required
              rows={5}
            />
            {getIssue('message') && <p className="text-sm font-medium text-destructive">{getIssue('message')}</p>}
          </div>
          <SubmitButton />
        </form>
      </CardContent>
    </Card>
  );
}
