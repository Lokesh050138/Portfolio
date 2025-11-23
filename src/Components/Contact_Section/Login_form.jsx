import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object().shape({
  name: yup.string().required("Name is required"),
  email: yup.string().email("Enter a valid email").required("Email is required"),
  message: yup.string().min(10, "Message must be at least 10 characters"),
});

export default function Login_form() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
    mode: "onChange",
  });

  const onSubmit = async (data) => {
    console.log("Contact form data:", data);
    await new Promise((r) => setTimeout(r, 1500));
    reset();
  };

  return (
    <section id="contact">
      <div className="py-20 flex items-center justify-center bg-gray-100 dark:bg-black px-4">
        <div className="w-full max-w-5xl bg-white dark:bg-[#1e293b] rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">

          {/* LEFT SIDE - Contact Info */}
          <div className="md:w-1/2 p-8 md:p-10 bg-gradient-to-br from-[#1e293b] to-[#0f172a] text-white flex flex-col justify-center">
            <h2 className="text-3xl font-bold mb-4">Get in touch</h2>
            <p className="text-gray-300 mb-8 leading-relaxed">
              If you like my work or would like to collaborate on a project, feel free to get in touch.
              You can reach out to me through the details below — I’ll do my best to respond as soon as possible.
            </p>

            <div className="space-y-4 text-gray-300 text-sm">

              <div>
                <h3 className="uppercase tracking-wide text-gray-400 text-xs font-semibold">
                  Email
                </h3>
                <p>hello@example.com</p>
              </div>
              <div>
                <h3 className="uppercase tracking-wide text-gray-400 text-xs font-semibold">
                  Telephone
                </h3>
                <p>+1 (555) 234-5678</p>
              </div>
              <div>
                <h3 className="uppercase tracking-wide text-gray-400 text-xs font-semibold">
                  Address
                </h3>
                <p>Khanpur,<br />New Delhi - 110080</p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE - Form */}
          <div className="md:w-1/2 p-8 md:p-10 bg-white dark:bg-[#1d133a]">
            <h2 className="text-2xl font-bold text-black dark:text-white mb-6">
              Contact Us
            </h2>

            {isSubmitSuccessful && (
              <p className="text-green-500 text-center mb-4">
                Thanks for contacting us!
              </p>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-black dark:text-gray-300 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  autoComplete="name"
                  {...register("name")}
                  className={`w-full px-4 py-2 rounded-lg bg-white dark:bg-[#0f172a] border ${errors.name ? "border-red-500" : "border-gray-700"
                    } text-black dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition`}
                  placeholder="Enter your name"
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-black dark:text-gray-300 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  autoComplete="email"
                  {...register("email")}
                  className={`w-full px-4 py-2 rounded-lg bg-white dark:bg-[#0f172a] border ${errors.email ? "border-red-500" : "border-gray-700"
                    } text-black dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition`}
                  placeholder="Enter your email"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                )}
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-medium text-black dark:text-gray-300 mb-1">
                  Message
                </label>
                <textarea
                  rows="4"
                  {...register("message")}
                  className={`w-full px-4 py-2 rounded-lg bg-white dark:bg-[#0f172a] border ${errors.message ? "border-red-500" : "border-gray-700"
                    } text-black dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition`}
                  placeholder="Write your message"
                />
                {errors.message && (
                  <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className={`group relative inline-flex w-full h-12 items-center justify-center overflow-hidden rounded-lg font-semibold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-[#1e293b] transition ${isSubmitting ? "opacity-50 cursor-not-allowed" : ""
                  }`}
              >
                <div className="translate-y-0 transition duration-300 group-hover:-translate-y-[150%]">
                  {isSubmitting ? "Sending..." : "Send Message"}
                </div>
                <div className="absolute translate-y-[150%] transition duration-300 group-hover:translate-y-0">
                  {isSubmitting ? "Sending..." : "Send Message"}
                </div>
              </button>

            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
