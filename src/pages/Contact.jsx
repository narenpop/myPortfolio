import React from "react";
import {motion} from 'framer-motion'
const Contact = () => (
  <motion.section 
  initial={{ x: 300, opacity: 0 }}
  animate={{ x: 0, opacity: 1 }}
  exit={{ x: -300, opacity: 0 }}
  transition={{ duration: 0.6, ease: "easeInOut" }}>
  <section className="p-8  mx-auto contact">
    <h2 className="text-3xl font-bold mb-6 text-center">Contact Me</h2>
    <form action="https://formsubmit.co/youremail@example.com" method="POST" className="space-y-4">
      <input type="hidden" name="_captcha" value="false" />
      <div>
        <label className="block text-sm font-medium mb-1">Name</label>
        <input name="name" type="text" required className="w-full px-4 py-2 border rounded-md bg-white dark:bg-gray-700" />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Email</label>
        <input name="email" type="email" required className="w-full px-4 py-2 border rounded-md bg-white dark:bg-gray-700" />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Message</label>
        <textarea name="message" rows="5" required className="w-full px-4 py-2 border rounded-md bg-white dark:bg-gray-700"></textarea>
      </div>
      <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition">
        Send Message
      </button>
    </form>
  </section>
  </motion.section>
);

export default Contact;