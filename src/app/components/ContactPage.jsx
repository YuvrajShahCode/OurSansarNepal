 "use client";

import React from "react";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center p-8">
      <div className="grid md:grid-cols-2 gap-8 max-w-6xl w-full">
        {/* Contact Info */}
        <div>
          <h2 className="text-3xl font-bold mb-6">Contact us</h2>
          <p className="mb-2">Our Sansar Nepal</p>
          <p className="mb-2">Janakpur, Dhanusha, Nepal</p>
          <p className="mb-4">What ?</p>

          <p className="mb-2">
            <span className="font-semibold">Phone:</span>{" "}
            +977-1-4545920 / 4540773 / 5970054 <br />
            Ext: 525, 528
          </p>

          <p>
            <span className="font-semibold">Email:</span>{" "}
            <a
              href="mailto:hostmaster@mercantile.com.np"
              className="text-blue-400 hover:underline"
            >
              saroj@oursansarnepal.org
            </a>
          </p>
        </div>

        {/* Google Map */}
        <div className="w-full h-80 md:h-full">
          <iframe
            // src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.1082374744696!2d85.31757347549434!3d27.711780925265915!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb190fc64a5c5f%3A0x4f6dbead7c7631a2!2sMercantile%20Communication%20Pvt.%20Ltd.!5e0!3m2!1sen!2snp!4v1691234567890"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d113710.51988037168!2d84.79061052946344!3d27.047421952523298!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39935446b21c98cb%3A0x42938e30ff4f6cb5!2sBirgunj!5e0!3m2!1sen!2snp!4v1759052855316!5m2!1sen!2snp"  referrerpolicy="no-referrer-when-downgrade"
            width="100%"
            height="100%"
            allowFullScreen
            loading="lazy"
            className="rounded-lg shadow-lg border-0"
          ></iframe>
        </div>
      </div>
    </div>
  );
}
