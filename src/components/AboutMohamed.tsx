import React, { useState } from "react";
import { Phone, MessageSquare, ShieldCheck, Mail, Globe, MapPin, Award, CheckCircle, Calendar, Send } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface AboutMohamedProps {
  onBackToHome: () => void;
}

export default function AboutMohamed({ onBackToHome }: AboutMohamedProps) {
  const [showCallConfirm, setShowCallConfirm] = useState(false);
  const [showScheduleConfirm, setShowScheduleConfirm] = useState(false);
  const [scheduleData, setScheduleData] = useState({
    name: "",
    email: "",
    topic: "Programming Course Help",
    message: ""
  });

  const handleDial = () => {
    window.location.href = "tel:+252710618182";
    setShowCallConfirm(false);
  };

  const handleWhatsApp = () => {
    // Direct WhatsApp message with helpful pre-filled text
    const text = encodeURIComponent("Habari Eng. Mohamed, Waxaan ku arkay SMARSOM Platform waxaana rabaa talo iyo hagis.");
    window.open(`https://wa.me/252710618182?text=${text}`, "_blank", "noopener,noreferrer");
  };

  const handleScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowScheduleConfirm(true);
    setTimeout(() => {
      setShowScheduleConfirm(false);
      setScheduleData({ name: "", email: "", topic: "Programming Course Help", message: "" });
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-[#080808] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        
        {/* Back navigation */}
        <button
          onClick={onBackToHome}
          className="mb-8 inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors cursor-pointer"
          id="back-to-home-btn"
        >
          <span>← Back to Platform</span>
        </button>

        {/* Executive Profile Card */}
        <div className="relative bg-[#111111] border border-blue-950 rounded-3xl overflow-hidden p-6 sm:p-8 mb-8" id="mohamed-profile-card">
          
          {/* Ambient graphic glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl -z-0"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl -z-0"></div>

          <div className="relative z-10 flex flex-col md:flex-row gap-6 items-center md:items-start text-center md:text-left">
            
            {/* Avatar block */}
            <div className="relative">
              <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 p-[3px] shadow-lg shadow-blue-500/20">
                <div className="w-full h-full bg-[#0F0F0F] rounded-2xl flex items-center justify-center">
                  <span className="text-4xl font-display font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                    MA
                  </span>
                </div>
              </div>
              <div className="absolute -bottom-2 -right-2 bg-blue-500 text-white rounded-full p-1.5 border-4 border-[#111] shadow-md">
                <ShieldCheck className="w-5 h-5 text-white" />
              </div>
            </div>

            {/* Profile info */}
            <div className="flex-1">
              <div className="flex items-center gap-2.5 justify-center md:justify-start">
                <h1 className="text-3xl font-display font-bold text-white tracking-tight">
                  Eng. Mohamed Muhammad Abdi
                </h1>
                <span className="bg-blue-900/40 text-blue-300 text-xs px-2.5 py-0.5 rounded-full font-medium border border-blue-800 hidden sm:inline-block">
                  Verified Builder
                </span>
              </div>
              
              <p className="text-blue-400 font-medium mt-1">Founder & Chief Technology Instructor at SMARSOM</p>
              
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mt-4 text-xs text-gray-400 font-mono">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-blue-500" />
                  <span>Mogadishu, Somalia (Global delivery)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-purple-500" />
                  <span>5+ Years Full-Stack Expertise</span>
                </div>
              </div>

              <p className="mt-4 text-sm text-gray-300 leading-relaxed max-w-xl">
                Eng. Mohamed is a pioneer in digital software architecture and AI mentorship within Somalia. 
                He actively guides students, developers, and energetic start-ups inside the SMARSOM Academy, 
                breaking down complex stacks into highly actionable Somali language tutorials and code playgrounds.
              </p>

              {/* Direct Access actions */}
              <div className="mt-6 flex flex-wrap gap-3 justify-center md:justify-start">
                <button
                  type="button"
                  onClick={() => setShowCallConfirm(true)}
                  className="inline-flex items-center gap-2 bg-[#191919] hover:bg-[#222] text-white border border-gray-800 px-4 py-2.5 rounded-xl text-sm font-medium transition-all group cursor-pointer"
                  id="direct-call-btn"
                >
                  <Phone className="w-4 h-4 text-emerald-500 group-hover:scale-110 transition-transform" />
                  <span>Call Direct: +252710618182</span>
                </button>

                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-700 hover:brightness-110 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition-all shadow-lg shadow-emerald-950/20 cursor-pointer"
                  id="direct-whatsapp-btn"
                >
                  <MessageSquare className="w-4 h-4 text-white" />
                  <span>Send WhatsApp Chat</span>
                </button>
              </div>

            </div>
          </div>
        </div>

        {/* Detailed Tabs/Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Specialities Column */}
          <div className="md:col-span-1 space-y-6">
            <div className="bg-[#111] border border-gray-900 rounded-2xl p-5">
              <h3 className="font-display font-semibold text-white text-base mb-4 flex items-center gap-2">
                <CheckCircle className="w-4.5 h-4.5 text-blue-500" />
                <span>Areas of Guidance</span>
              </h3>
              <ul className="space-y-3 text-sm text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 font-bold">•</span>
                  <span>HTML, CSS & JavaScript Essentials</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-500 font-bold">•</span>
                  <span>React.js & Full-stack Architectures</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 font-bold">•</span>
                  <span>AI Prompt Engineering & GPT Pipelines</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-500 font-bold">•</span>
                  <span>Digital Freelancing on global markets</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 font-bold">•</span>
                  <span>Website Deployments & Cloud Hosting</span>
                </li>
              </ul>
            </div>

            <div className="bg-[#111] border border-gray-900 rounded-2xl p-5 text-center">
              <p className="text-[#999] text-xs">Direct Support Hours</p>
              <p className="text-white text-sm font-semibold mt-1">Saturday — Thursday (9AM - 8PM EAT)</p>
              <p className="text-xs text-blue-400 mt-2">Active WhatsApp Support</p>
            </div>
          </div>

          {/* Interactive Request Form & Bio Column */}
          <div className="md:col-span-2 space-y-6">
            <div className="bg-[#111] border border-gray-900 rounded-2xl p-6">
              <h2 className="text-xl font-display font-bold text-white mb-2">Dedicated Mentor Biography</h2>
              <p className="text-sm text-gray-300 leading-relaxed">
                Eng. Mohamed founded SMARSOM with a key mission: to bridge the technology gap for Somali youth of this generation. By establishing free web lessons, direct support lines, and a streamlined freelance portal, he empowers local developers to build high-quality websites and export software globally. He firmly believes that with internet access and basic coding skills, anyone can build their digital destiny.
              </p>
              
              <div className="mt-4 bg-blue-950/20 border border-blue-900/30 rounded-xl p-4 flex items-start gap-3">
                <Award className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                <p className="text-xs text-gray-300 leading-relaxed">
                  <strong className="text-blue-300">Direct Message Guarantee:</strong> Tapping on the WhatsApp chat matches you straight to Eng. Mohamed's direct business line. Feel free to request project audits, academy registrations, or freelance developer team requests.
                </p>
              </div>
            </div>

            {/* Request a Consultation form */}
            <div className="bg-[#111] border border-gray-900 rounded-2xl p-6">
              <h2 className="text-xl font-display font-bold text-white mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-purple-500" />
                <span>Message Eng. Mohamed Offline</span>
              </h2>

              <form onSubmit={handleScheduleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-gray-400 mb-1.5 font-mono">Your Name</label>
                    <input
                      type="text"
                      required
                      value={scheduleData.name}
                      onChange={(e) => setScheduleData({ ...scheduleData, name: e.target.value })}
                      className="w-full bg-[#181818] border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
                      placeholder="e.g., Yahya"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-400 mb-1.5 font-mono">Your Email</label>
                    <input
                      type="email"
                      required
                      value={scheduleData.email}
                      onChange={(e) => setScheduleData({ ...scheduleData, email: e.target.value })}
                      className="w-full bg-[#181818] border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
                      placeholder="e.g., yahya@gmail.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-gray-400 mb-1.5 font-mono font-medium">Topic of Interest</label>
                  <select
                    value={scheduleData.topic}
                    onChange={(e) => setScheduleData({ ...scheduleData, topic: e.target.value })}
                    className="w-full bg-[#181818] border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
                  >
                    <option value="Programming Course Help">Programming & Coding Course Help</option>
                    <option value="AI Integration Assistance">AI Tools & Prompt Assistance</option>
                    <option value="Freelancing Guidance">Freelance Workspace Inquiry</option>
                    <option value="Business Website Development">Request Custom Website built by SMARSOM</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-gray-400 mb-1.5 font-mono">Your Message</label>
                  <textarea
                    rows={3}
                    required
                    value={scheduleData.message}
                    onChange={(e) => setScheduleData({ ...scheduleData, message: e.target.value })}
                    className="w-full bg-[#181818] border border-gray-800 rounded-xl p-4 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="Qor fariintaada halkaan..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:brightness-110 text-white px-5 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message to Mentor</span>
                </button>
              </form>
            </div>

          </div>
        </div>

        {/* Modal: Confirm Dialogue to Dial Phone */}
        <AnimatePresence>
          {showCallConfirm && (
            <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-[#121212] border border-blue-900 rounded-2xl max-w-sm w-full p-6 text-center"
              >
                <div className="w-12 h-12 bg-blue-950 rounded-full flex items-center justify-center mx-auto mb-4 border border-blue-800">
                  <Phone className="w-6 h-6 text-blue-400" />
                </div>
                <h3 className="font-display font-bold text-lg text-white">Call Eng. Mohamed?</h3>
                <p className="text-sm text-gray-400 mt-2">
                  This action triggers a direct, real phone call to <span className="text-white font-semibold font-mono">+252 71 0618182</span> on your device.
                </p>
                <div className="mt-6 flex gap-3">
                  <button
                    onClick={() => setShowCallConfirm(false)}
                    className="flex-1 px-4 py-2 bg-gray-900 text-gray-300 border border-gray-800 hover:bg-gray-800 transition-colors rounded-xl text-sm cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleDial}
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:brightness-110 text-white transition-all rounded-xl text-sm cursor-pointer"
                  >
                    Dial Now
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Floating schedule alert */}
        <AnimatePresence>
          {showScheduleConfirm && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              className="fixed bottom-6 right-6 bg-[#162a1b] border border-emerald-800/50 rounded-2xl p-4 text-emerald-300 max-w-sm flex items-start gap-3 shadow-xl z-50"
            >
              <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-sm">Message Sent Successfully!</p>
                <p className="text-xs text-gray-300 mt-1">Fariintaada waa la gudbiyay. Eng. Mohamed ayaa dib kula soo xiriiri doona email-kaaga dhawaan.</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
