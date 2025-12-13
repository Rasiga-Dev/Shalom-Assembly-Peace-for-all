// // "use client";

// // import Hero from "../components/Hero";
// // import img1 from "../assets/img12.jpg";
// // import Footer from "../components/Footer";

// // export default function ContactUs() {
// //     return (
// //         <div>

// //             {/* HERO SECTION */}
// //             <Hero
// //                 title="Contact Us"
// //                 subtitle="We’re Here to Pray, Support, and Walk With You"
// //                 backgroundImage={img1}
// //                 bibleVerse={`"Call to Me and I will answer you and tell you great and unsearchable things you do not know." – Jeremiah 33:3`}
// //             />


// //             <Footer />
// //         </div>
// //     );
// // }


// "use client";

// import React, { useState } from "react";
// import Hero from "../components/Hero";
// import Footer from "../components/Footer";
// import img1 from "../assets/img12.jpg";

// /**
//  * Replace with your WhatsApp number in international format (no +).
//  * Example (India): "919876543210"
//  */
// const WHATSAPP_NUMBER = "919849621090";

// type FormState = {
//   name: string;
//   email: string;
//   phone: string;
//   message: string;
// };

// export default function ContactUs() {
//   const [form, setForm] = useState<FormState>({
//     name: "",
//     email: "",
//     phone: "",
//     message: "",
//   });

//   const [errors, setErrors] = useState<Record<string, string>>({});
//   const [submitting, setSubmitting] = useState(false);
//   const [status, setStatus] = useState<null | "sent" | "failed">(null);

//   function handleChange(
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
//   ) {
//     const { name, value } = e.target;
//     setForm((s) => ({ ...s, [name]: value }));
//   }

//   function validate() {
//     const err: Record<string, string> = {};
//     if (!form.name.trim()) err.name = "Name is required";
//     if (!form.message.trim()) err.message = "Message is required";
//     if (form.email && !/^\S+@\S+\.\S+$/.test(form.email))
//       err.email = "Invalid email";
//     if (form.phone && !/^\+?[0-9]{7,15}$/.test(form.phone))
//       err.phone = "Invalid phone";
//     return err;
//   }

//   function openWhatsApp() {
//     const lines: string[] = [
//       `Hello! My name is ${form.name || "(no name)"}.`,
//       "",
//       form.message || "-",
//       "",
//       `Email: ${form.email || "-"}`,
//       `Phone: ${form.phone || "-"}`,
//     ];
//     const full = lines.join("\n");
//     const encoded = encodeURIComponent(full);
//     const url = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encoded}`;
//     window.open(url, "_blank", "noopener,noreferrer");
//   }

//   async function handleSubmit(e: React.FormEvent) {
//     e.preventDefault();
//     setStatus(null);
//     const v = validate();
//     setErrors(v);
//     if (Object.keys(v).length > 0) return;

//     setSubmitting(true);
//     try {
//       // Frontend-only flow: open WhatsApp web/app with prefilled message
//       openWhatsApp();
//       setStatus("sent");
//     } catch (err) {
//       console.error(err);
//       setStatus("failed");
//     } finally {
//       setSubmitting(false);
//     }
//   }

//   return (
//     <div>
//       {/* HERO SECTION */}
//       <Hero
//         title="Contact Us"
//         subtitle="We’re Here to Pray, Support, and Walk With You"
//         backgroundImage={img1}
//         bibleVerse={`"Call to Me and I will answer you and tell you great and unsearchable things you do not know." – Jeremiah 33:3`}
//       />

//       {/* CONTACT FORM */}
//       <section className="py-12">
//         <div className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow-md">
//           <h2 className="text-2xl font-semibold mb-4">Get in touch</h2>

//           <form onSubmit={handleSubmit} className="space-y-4">
//             <div>
//               <label className="block text-sm font-medium mb-1">Name</label>
//               <input
//                 name="name"
//                 value={form.name}
//                 onChange={handleChange}
//                 className="w-full border rounded px-3 py-2"
//                 placeholder="Your name"
//                 aria-required
//               />
//               {errors.name && (
//                 <p className="text-sm text-red-600 mt-1">{errors.name}</p>
//               )}
//             </div>

//             <div>
//               <label className="block text-sm font-medium mb-1">
//                 Email (optional)
//               </label>
//               <input
//                 name="email"
//                 value={form.email}
//                 onChange={handleChange}
//                 className="w-full border rounded px-3 py-2"
//                 placeholder="you@example.com"
//                 type="email"
//               />
//               {errors.email && (
//                 <p className="text-sm text-red-600 mt-1">{errors.email}</p>
//               )}
//             </div>

//             <div>
//               <label className="block text-sm font-medium mb-1">
//                 Phone (optional)
//               </label>
//               <input
//                 name="phone"
//                 value={form.phone}
//                 onChange={handleChange}
//                 className="w-full border rounded px-3 py-2"
//                 placeholder="+919876543210"
//                 type="tel"
//               />
//               {errors.phone && (
//                 <p className="text-sm text-red-600 mt-1">{errors.phone}</p>
//               )}
//             </div>

//             <div>
//               <label className="block text-sm font-medium mb-1">Message</label>
//               <textarea
//                 name="message"
//                 value={form.message}
//                 onChange={handleChange}
//                 rows={5}
//                 className="w-full border rounded px-3 py-2"
//                 placeholder="Tell us how we can help..."
//               />
//               {errors.message && (
//                 <p className="text-sm text-red-600 mt-1">{errors.message}</p>
//               )}
//             </div>

//             <div className="flex items-center gap-3">
//               <button
//                 type="submit"
//                 disabled={submitting}
//                 className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-60"
//               >
//                 {submitting ? "Opening WhatsApp..." : "Send via WhatsApp"}
//               </button>

             
//             </div>
//           </form>

//           {/* simple status messages */}
//           <div className="mt-4">
//             {status === "sent" && (
//               <div className="text-green-700">
//                 WhatsApp opened — complete the message in WhatsApp to send.
//               </div>
//             )}
//             {status === "failed" && (
//               <div className="text-red-700">Something went wrong. Try again.</div>
//             )}
//           </div>

//           <p className="mt-4 text-xs text-gray-500">
//             By clicking Send you will be redirected to WhatsApp. Make sure
//             WhatsApp is installed on mobile or use WhatsApp Web on desktop.
//           </p>
//         </div>
//       </section>

//       <Footer />
//     </div>
//   );
// }



"use client";

import React, { useState } from "react";
import Hero from "../components/Hero";
import Footer from "../components/Footer";
import img1 from "../assets/img12.jpg";

/** Your WhatsApp Number (no +) */
const WHATSAPP_NUMBER = "919849621090";

type FormState = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

export default function ContactUs() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<null | "sent" | "failed">(null);

  // handleChange now also clears the error for that field
  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    // Clear the error for this field as soon as user types
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }

  function validate() {
    const err: Record<string, string> = {};
    const name = form.name.trim();
    const email = form.email.trim();
    const phone = form.phone.trim();
    const message = form.message.trim();

    if (!name) err.name = "Name is required";
    if (!email) err.email = "Email is required";
    if (email && !/^\S+@\S+\.\S+$/.test(email)) err.email = "Invalid email format";

    if (!phone) err.phone = "Phone number is required";
    // allow only digits (10-15 digits). If you want + allow, adjust regex.
    if (phone && !/^[0-9]{10,15}$/.test(phone))
      err.phone = "Phone number must be 10–15 digits (numbers only)";

    if (!message) err.message = "Message is required";

    return err;
  }

  function openWhatsApp() {
    const finalMessage =
      `📍 *Shalom Assembly Church – Website Contact Form*\n\n` +
      `👤 *Name:* ${form.name}\n` +
      `📧 *Email:* ${form.email}\n` +
      `📱 *Phone:* ${form.phone}\n\n` +
      `📝 *Message:*\n${form.message}`;

    const encoded = encodeURIComponent(finalMessage);
    const url = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encoded}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);

    const v = validate();
    setErrors(v);
    if (Object.keys(v).length > 0) {
      // there are validation errors -> don't proceed
      return;
    }

    setSubmitting(true);
    try {
      openWhatsApp();
      setStatus("sent");
      // Optionally clear form after opening WhatsApp:
      // setForm({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      console.error(err);
      setStatus("failed");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      {/* HERO SECTION */}
      <Hero
        title="Contact Us"
        subtitle="We’re Here to Pray, Support, and Walk With You"
        backgroundImage={img1}
        bibleVerse={`"Call to Me and I will answer you and tell you great and unsearchable things you do not know." – Jeremiah 33:3`}
      />

      {/* CONTACT FORM */}
      <section className="py-12">
        <div className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold mb-4">Get in touch</h2>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label className="block text-sm font-medium mb-1">Name *</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className={`w-full border rounded px-3 py-2 ${
                  errors.name ? "border-red-500" : ""
                }`}
                placeholder="Your name"
                autoComplete="name"
              />
              {errors.name && (
                <p className="text-sm text-red-600 mt-1">{errors.name}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Email *</label>
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                type="email"
                className={`w-full border rounded px-3 py-2 ${
                  errors.email ? "border-red-500" : ""
                }`}
                placeholder="you@example.com"
                autoComplete="email"
              />
              {errors.email && (
                <p className="text-sm text-red-600 mt-1">{errors.email}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Phone *</label>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                type="tel"
                className={`w-full border rounded px-3 py-2 ${
                  errors.phone ? "border-red-500" : ""
                }`}
                placeholder="9876543210"
                autoComplete="tel"
              />
              {errors.phone && (
                <p className="text-sm text-red-600 mt-1">{errors.phone}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Message *</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={5}
                className={`w-full border rounded px-3 py-2 ${
                  errors.message ? "border-red-500" : ""
                }`}
                placeholder="Tell us how we can help..."
              />
              {errors.message && (
                <p className="text-sm text-red-600 mt-1">{errors.message}</p>
              )}
            </div>

            <div>
              <button
                type="submit"
                disabled={submitting}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-60"
              >
                {submitting ? "Opening WhatsApp..." : "Send Message"}
              </button>
            </div>
          </form>

          <div className="mt-4">
            {status === "sent" && (
              <div className="text-green-700">
                WhatsApp opened — message prepared with church details.
              </div>
            )}
            {status === "failed" && (
              <div className="text-red-700">Something went wrong. Try again.</div>
            )}
          </div>

          <p className="mt-4 text-xs text-gray-500">
            By clicking Send, you will be redirected to WhatsApp. Make sure
            WhatsApp is installed on mobile or use WhatsApp Web on desktop.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
