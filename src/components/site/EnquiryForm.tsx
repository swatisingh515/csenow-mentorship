"use client";

import { useActionState, useEffect } from "react";
import { submitEnquiry, type EnquiryResult } from "@/app/actions/enquiries";
import { toast } from "./Toaster";

export function EnquiryForm() {
  const [state, action, pending] = useActionState<EnquiryResult | null, FormData>(
    submitEnquiry,
    null,
  );

  useEffect(() => {
    if (state?.ok) toast("Enquiry sent! We will reply soon.", "📩");
    else if (state?.error) toast(state.error, "⚠️");
  }, [state]);

  return (
    <form className="cfbox" action={action}>
      <div className="cfb-t">Send an Enquiry</div>
      <div className="cfb-s">
        Fill this form and we&apos;ll reply within a few hours with program details and fees.
      </div>
      <div className="frow">
        <div className="fg"><label>First Name</label><input type="text" name="first_name" placeholder="Your name" /></div>
        <div className="fg"><label>Last Name</label><input type="text" name="last_name" placeholder="Last name" /></div>
      </div>
      <div className="fg"><label>Email</label><input type="email" name="email" placeholder="your@email.com" /></div>
      <div className="fg"><label>WhatsApp Number</label><input type="tel" name="phone" placeholder="+91 98765 43210" /></div>
      <div className="fg">
        <label>Preparation Stage</label>
        <select name="stage" defaultValue="">
          <option value="">Select stage...</option>
          <option>Just Starting</option>
          <option>Prelims Prep</option>
          <option>Mains Prep</option>
          <option>Working Professional</option>
          <option>College Student</option>
        </select>
      </div>
      <div className="fg">
        <label>Message</label>
        <textarea name="message" placeholder="Tell us your preparation stage, target year, main challenges..." />
      </div>
      <button className="fsubmit" type="submit" disabled={pending}>
        {pending ? "Sending…" : "Send Enquiry →"}
      </button>
    </form>
  );
}
