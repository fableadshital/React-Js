import React, { useState } from "react";
import img2 from "../assets/img2.png";
import toast from "react-hot-toast";

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setErrors({
      ...errors,
      [name]: "",
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors = {
      name: "",
      email: "",
      phone: "",
      company: "",
      message: "",
    };

    let isValid = true;

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
      isValid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
      isValid = false;
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone is required";
      isValid = false;
    }

    if (!formData.company.trim()) {
      newErrors.company = "Company is required";
      isValid = false;
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
      isValid = false;
    }

    setErrors(newErrors);

    if (isValid) {
      // alert("Form Submitted Successfully!");
      toast.success("Form Submitted Successfully!");

      console.log(formData);

      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        message: "",
      });
    }
  };

  return (
    <div className="bg-[#F9F8F6] pt-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">

        {/* Hero Section */}
        <section className="relative h-[450px] flex items-center overflow-hidden mb-24">
          <div className="absolute inset-0 z-0">
            <img
              src={img2}
              alt="Contact Hero"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="relative z-10 ml-0 md:ml-12 bg-stone-800 text-white p-12 md:p-16 max-w-md text-center">
            <div className="mb-6 flex justify-center">
              Nexora
            </div>

            <h1 className="text-3xl font-serif uppercase tracking-[0.3em] mb-8">
              Contact Us
            </h1>

            <div className="w-8 h-[1px] bg-stone-500 mx-auto mb-8"></div>

            <p className="text-[10px] uppercase tracking-[0.2em] mb-6 text-stone-400">
              Follow us on social media
            </p>

            <div className="flex justify-center gap-4">
              {["FB", "TW", "IG", "LI", "PI"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-[10px] hover:text-stone-400 transition-colors"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Info */}
        <section className="text-center mb-24">
          <h2 className="text-2xl font-serif uppercase tracking-[0.3em] text-stone-800 mb-4">
            Get In Touch With Us
          </h2>

          <p className="text-[11px] text-stone-500 uppercase tracking-widest max-w-lg mx-auto leading-relaxed mb-16">
            Lorem ipsum dolor sit amet consectetur adipiscing elit mattis sit
            phasellus mollis sit aliquam sit nullam.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-stone-200 pb-24">
            <div>
              <h4 className="text-[10px] uppercase font-bold tracking-widest text-stone-800 mb-3">
                Office Hours
              </h4>
              <p className="text-[11px] text-stone-500 tracking-widest">
                Monday - Friday
              </p>
              <p className="text-[11px] text-stone-500 tracking-widest">
                8:00 AM to 5:00 PM
              </p>
            </div>

            <div>
              <h4 className="text-[10px] uppercase font-bold tracking-widest text-stone-800 mb-3">
                Email
              </h4>
              <p className="text-[11px] text-stone-500 tracking-widest lowercase">
                contact@moonstudio.com
              </p>
            </div>

            <div>
              <h4 className="text-[10px] uppercase font-bold tracking-widest text-stone-800 mb-3">
                Phone
              </h4>
              <p className="text-[11px] text-stone-500 tracking-widest">
                +91 000 - 0000
              </p>
            </div>

            <div>
              <h4 className="text-[10px] uppercase font-bold tracking-widest text-stone-800 mb-3">
                Location
              </h4>
              <p className="text-[11px] text-stone-500 tracking-widest">
                123 Studio Street,
              </p>
              <p className="text-[11px] text-stone-500 tracking-widest">
                Surat, Gujarat 395000
              </p>
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section className="max-w-4xl mx-auto mb-32">
          <form className="space-y-10" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

              <div>
                <label className="text-[10px] uppercase font-bold tracking-widest">
                  Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  className="w-full mt-2 border border-stone-300 p-4 outline-none focus:border-stone-800"
                />

                {errors.name && (
                  <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                )}
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold tracking-widest">
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  className="w-full mt-2 border border-stone-300 p-4 outline-none focus:border-stone-800"
                />

                {errors.email && (
                  <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                )}
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold tracking-widest">
                  Phone
                </label>

                <input
  type="tel"
  name="phone"
  value={formData.phone}
  onChange={handleChange}
  placeholder="Enter 10 digit phone number"
  maxLength={10}
  className="w-full mt-2 border border-stone-300 p-4 outline-none focus:border-stone-800"
  onInput={(e) => {
    e.currentTarget.value = e.currentTarget.value.replace(/\D/g, "");
  }}
/>

                {errors.phone && (
                  <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                )}
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold tracking-widest">
                  Company
                </label>

                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Company Name"
                  className="w-full mt-2 border border-stone-300 p-4 outline-none focus:border-stone-800"
                />

                {errors.company && (
                  <p className="text-red-500 text-xs mt-1">{errors.company}</p>
                )}
              </div>
            </div>

            <div>
              <label className="text-[10px] uppercase font-bold tracking-widest">
                Message
              </label>

              <textarea
                rows={6}
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="How can we help?"
                className="w-full mt-2 border border-stone-300 p-4 outline-none resize-none focus:border-stone-800"
              />

              {errors.message && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="flex justify-center">
              <button
                type="submit"
                className="bg-stone-800 text-white px-12 py-4 uppercase tracking-widest hover:bg-stone-700 transition cursor-pointer"
              >
                Send Message
              </button>
            </div>
          </form>
        </section>
      </div>

      {/* Google Map */}
      <section className="w-full h-[500px] bg-stone-200">
        <iframe
          title="Moon Studio Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119066.52982230407!2d72.75058034335938!3d21.15914250000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04e59411d1563%3A0xfe4558290938b042!2sSurat%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1715000000000"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
        ></iframe>
      </section>
    </div>
  );
};

export default ContactPage;