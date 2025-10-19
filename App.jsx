import React from "react";
import logo from './assets/logo.jpg';

export default function App() {
  const whatsapp = '+201095327128';
  const prefilled = encodeURIComponent('مرحبا 👋 أنا أريد معرفة المزيد عن خدمات ECHO Creations.');
  const whatsappLink = `https://wa.me/${whatsapp.replace('+','') }?text=${prefilled}`;

  return (
    <div className="min-h-screen w-full bg-black text-white">
      {/* Navbar - sticky */}
      <nav className="sticky top-0 z-50 bg-black/60 backdrop-blur-md border-b border-gray-900">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src={logo} alt="ECHO" className="w-12 h-12 object-contain"/>
            <span className="font-semibold text-lg">ECHO Creations</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <a href="#about" className="opacity-80 hover:opacity-100">About</a>
            <a href="#services" className="opacity-80 hover:opacity-100">Services</a>
            <a href="#contact" className="opacity-80 hover:opacity-100">Contact</a>
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-700">WhatsApp</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <header className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-[#020617] to-black opacity-60"></div>
        <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-[radial-gradient(circle,rgba(0,140,255,0.45)_0%,rgba(0,0,0,0)_70%)] blur-3xl animate-pulse-slow"></div>

        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">ECHO - Digital Excellence</h1>
          <p className="text-lg max-w-2xl mx-auto opacity-80 mb-8">
            We craft premium digital experiences powered by modern design, creativity, and high-end brand presence.
          </p>
          <div className="flex items-center gap-4 justify-center">
            <a href="#contact" className="px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700">Contact Us</a>
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="px-6 py-3 rounded-full border border-blue-600">Chat on WhatsApp</a>
          </div>
        </div>
      </header>

      {/* About */}
      <section id="about" className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-semibold mb-4">About ECHO Creations</h2>
        <p className="text-gray-300 max-w-3xl">
          ECHO Creations is a full-service content and digital agency specializing in content creation, UI/UX design, and ads & marketing.
          We help brands build a premium presence online through strategic storytelling and polished visuals.
        </p>
      </section>

      {/* Services */}
      <section id="services" className="bg-[#040405] py-12">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {title: 'Content Creation', desc: 'Short-form & long-form video, reels, product photography, UGC.'},
            {title: 'UI/UX Design', desc: 'Design systems, prototypes, web & mobile interfaces.'},
            {title: 'Ads & Marketing', desc: 'Social ads, strategy, and campaign management.'},
          ].map(s => (
            <div key={s.title} className="bg-[#0a0a0a] p-8 rounded-2xl shadow-xl border border-[#0f0f0f]">
              <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
              <p className="text-sm opacity-70">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-4xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-semibold mb-4">Get in touch</h2>
        <p className="mb-6 text-gray-300">Ready to start a project? Send us a message or start a WhatsApp chat.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <form onSubmit={(e)=>{e.preventDefault(); alert('This demo form is not connected. Please use WhatsApp CTA.')}} className="space-y-4 bg-[#0b0b0b] p-6 rounded-lg border border-[#111]">
            <input className="w-full p-3 rounded bg-black border border-gray-800" placeholder="Name" />
            <input className="w-full p-3 rounded bg-black border border-gray-800" placeholder="Email" />
            <textarea className="w-full p-3 rounded bg-black border border-gray-800" placeholder="Message" rows="5"></textarea>
            <div className="flex items-center gap-3">
              <button type="submit" className="px-4 py-2 rounded bg-blue-600">Send</button>
              <a href={whatsappLink} target="_blank" rel="noreferrer" className="px-4 py-2 rounded border border-blue-600">Open WhatsApp</a>
            </div>
          </form>

          <div className="bg-[#0b0b0b] p-6 rounded-lg border border-[#111]">
            <h3 className="font-semibold mb-2">Contact Info</h3>
            <p className="text-sm opacity-70">WhatsApp: <a href={whatsappLink} className="text-blue-400">{whatsapp}</a></p>
            <p className="text-sm opacity-70">Location: Remote / Online</p>
            <div className="mt-6">
              <h4 className="font-medium mb-2">Ready to talk?</h4>
              <a href={whatsappLink} target="_blank" rel="noreferrer" className="inline-block px-4 py-2 rounded bg-blue-600">Start WhatsApp Chat</a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-gray-900 py-8 mt-12">
        <div className="max-w-6xl mx-auto px-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} ECHO Creations — All rights reserved.
        </div>
      </footer>
    </div>
  );
}
