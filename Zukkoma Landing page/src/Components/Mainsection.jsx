import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import {
  FaUserGraduate,
  FaMoneyBillWave,
  FaSms,
  FaChartBar,
  FaCogs,
  FaUserFriends,
  FaCheckCircle,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaArrowRight,
  FaSchool,
  FaUserAlt,
} from "react-icons/fa";
import { RiCalendarCheckFill } from "react-icons/ri";
import { AiOutlineTeam } from "react-icons/ai";

const Mainsection = () => {
  // 1. Form ma'lumotlari uchun state
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    centerName: "",
    plan: "Tanlanmagan",
  });
  const [loading, setLoading] = useState(false);

  // 2. Smooth Scroll uchun Ref
  const contactRef = useRef(null);

  const scrollToContact = (planName) => {
    setFormData((prev) => ({ ...prev, plan: planName }));
    contactRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // 3. Telegramga xabar yuborish funksiyasi
  const handleSendMessage = async (e) => {
    e.preventDefault();
    setLoading(true);

    const botToken = "8574308811:AAGbTxvefjjPEb3yt-oE6XWUMgRCBpZfbIk";
    const chatIds = ["7103297843", "7078314002"];

    const text = `
🚀 **Yangi ariza (Zukkoma LMS)**
━━━━━━━━━━━━━━━━━━
👤 **Ism:** ${formData.name}
📞 **Tel:** ${formData.phone}
🏢 **Markaz:** ${formData.centerName}
💎 **Tanlangan tarif:** ${formData.plan}
━━━━━━━━━━━━━━━━━━
🕒 Vaqt: ${new Date().toLocaleString()}
    `;

    try {
      const sendPromises = chatIds.map((id) =>
        fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: id,
            text: text,
            parse_mode: "Markdown",
          }),
        }),
      );

      const results = await Promise.all(sendPromises);

      if (results.some((res) => res.ok)) {
        alert("Arizangiz muvaffaqiyatli yuborildi!");
        setFormData({
          name: "",
          phone: "",
          centerName: "",
          plan: "Tanlanmagan",
        });
      } else {
        alert("Xatolik yuz berdi. Botni tekshiring.");
      }
    } catch (error) {
      alert("Internetda xatolik!");
    } finally {
      setLoading(false);
    }
  };

  const plans = [
    {
      name: "Arzon",
      desc: "Kichik markazlar uchun",
      price: "4.990",
      pricePeriod: "har bir faol foydalanuvchiga",
      features: [
        "200 tagacha foydalanuvchi",
        "Hisobotlar tahlili",
        "Qarzdor o'quvchilarni kuzatish",
        "Davomat tizimi",
      ],
      highlight: false,
      buttonText: "Tanlash",
    },
    {
      name: "Qimmat",
      desc: "O'sayotgan bizneslar uchun",
      price: "8.500",
      pricePeriod: "har bir faol foydalanuvchiga",
      features: [
        "500 tagacha foydalanuvchi",
        "SMS xabarnomalar",
        "Moliya & CRM",
        "Kengaytirilgan hisobot",
        "Filliallar boshqaruvi",
        "Metodologiya",
      ],
      highlight: true,
      buttonText: "Hozir boshlash",
    },
    {
      name: "Pro",
      desc: "Yirik kompaniyalar uchun",
      price: "9.990",
      pricePeriod: "har bir faol foydalanuvchiga",
      features: [
        "Cheksiz foydalanuvchi",
        "SMS xabarnomalar",
        "Moliya & CRM",
        "Kengaytirilgan hisobot",
        "Filliallar boshqaruvi",
        "Metodologiya",
        "Qarzdor o'quvchilarni kuzatish",
        "Yana boshqa funksionalliklar",
      ],
      highlight: false,
      buttonText: "Bog'lanish",
    },
  ];

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-900 selection:bg-teal-100 selection:text-teal-900 scroll-smooth">
      {/* 1. Header */}
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-100">
        <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-3xl font-black text-teal-600 tracking-tighter">
            Zukkoma
          </div>
          <div className="hidden md:flex space-x-8 text-sm font-bold text-slate-600">
            <a href="#home" className="text-teal-600">
              Asosiy
            </a>
            <a href="#pricing" className="hover:text-teal-600 transition">
              Tariflar
            </a>
            <a href="#about" className="hover:text-teal-600 transition">
              Biz haqimizda
            </a>
            <a href="#contact" className="hover:text-teal-600 transition">
              Bog'lanish
            </a>
          </div>
        </nav>
      </header>

      {/* 2. Hero Section */}
      <section id="home" className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-teal-50 rounded-full blur-[120px] opacity-60"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-blue-50 rounded-full blur-[100px] opacity-60"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8">
            <h1 className="text-6xl lg:text-7xl font-black text-slate-900 leading-[1.1]">
              O'quv markazini <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-emerald-500">
                raqamli boshqaring
              </span>
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
              Zukkoma — bu faqat LMS emas. Bu sizning biznesingizni
              avtomatlashtiruvchi, xarajatlarni kamaytiruvchi va daromadni
              oshiruvchi aqlli ekotizimdir.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={() => scrollToContact("ARZON")}
                className="group bg-teal-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-teal-700 transition-all flex items-center gap-3 shadow-xl shadow-teal-100">
                Hozir boshlang{" "}
                <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative">
            <div className="relative z-10 bg-white p-4 rounded-[2.5rem] shadow-2xl border border-slate-100">
              <img
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2426"
                alt="Dashboard"
                className="rounded-[1.5rem] w-full object-cover aspect-video"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-slate-900 text-white p-6 rounded-2xl shadow-2xl hidden sm:block text-left">
              <p className="text-sm opacity-70">Oylik tushum</p>
              <p className="text-2xl font-bold tracking-tight">
                +45,800,000 UZS
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. Features Banner */}
      <section className="bg-slate-50 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between gap-6">
          {[
            { icon: FaUserGraduate, text: "Talaba nazorati" },
            { icon: FaMoneyBillWave, text: "Moliya boshqaruvi" },
            { icon: FaSms, text: "Ommaviy SMS yuborish" },
            { icon: FaChartBar, text: "Real-vaqt hisoboti" },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="flex items-center space-x-4 bg-white p-6 rounded-2xl shadow-sm flex-1 min-w-[250px] border border-slate-100">
              <item.icon className="text-teal-500 text-3xl shrink-0" />
              <span className="text-lg font-bold text-slate-700">
                {item.text}
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. Detailed Features */}
      <section id="about" className="bg-white py-24 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">
              Barcha vositalar bir joyda
            </h2>
            <p className="text-xl text-slate-500 max-w-3xl mx-auto italic">
              O'quv markazini samarali boshqarish uchun barcha kerakli
              imkoniyatlar.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: RiCalendarCheckFill,
                title: "Davomat Tizimi",
                text: "Darsga qatnashishni oson va aniq kuzatib boring, shaffoflikni ta'minlang.",
              },
              {
                icon: FaUserFriends,
                title: "O'qituvchilar kabineti",
                text: "O'qituvchilar o'z dars jadvalini ko'rishlari va materiallarni boshqarishlari mumkin.",
              },
              {
                icon: FaMoneyBillWave,
                title: "Tushum va hisob-kitob",
                text: "To'lovlarni avtomatik hisoblang, hisobotlarni oson tayyorlang va nazorat qiling.",
              },
              {
                icon: AiOutlineTeam,
                title: "CRM integratsiya",
                text: "Mijozlar bilan aloqani yaxshilang, marketing va sotuvlarni samarali boshqaring.",
              },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                whileHover={{ y: -10 }}
                className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 text-left group hover:bg-white hover:shadow-2xl transition-all duration-300">
                <div className="bg-white p-4 inline-block rounded-2xl shadow-inner mb-6 group-hover:bg-teal-600 transition-colors">
                  <feature.icon className="text-teal-600 text-4xl group-hover:text-white" />
                </div>
                <h4 className="text-2xl font-bold text-slate-800 mb-4 group-hover:text-teal-700">
                  {feature.title}
                </h4>
                <p className="text-slate-500 leading-relaxed text-sm">
                  {feature.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Pricing Section */}
      <section id="pricing" className="bg-slate-50 py-28 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900">
              Oson narxlar rejasi
            </h2>
            <p className="text-xl text-slate-500">
              Sizning markazingiz hajmidan kelib chiqqan holda mos tarifni
              tanlang.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-6xl mx-auto">
            {plans.map((plan, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className={`relative p-10 rounded-[3rem] transition-all duration-500 ${plan.highlight ? "bg-white shadow-2xl border-4 border-orange-400 scale-105 z-10" : "bg-white/50 border border-slate-200 hover:bg-white hover:shadow-xl"}`}>
                {plan.highlight && (
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-orange-500 text-white text-xs font-black px-6 py-2 rounded-full uppercase tracking-tighter shadow-lg shadow-orange-200">
                    Ommabop
                  </div>
                )}
                <h3 className="text-2xl font-black mb-2 text-slate-900">
                  {plan.name}
                </h3>
                <p className="text-sm text-slate-500 mb-8 font-medium">
                  {plan.desc}
                </p>
                <div className="mb-10">
                  <span className="text-5xl font-black text-slate-950 tracking-tighter">
                    {plan.price}
                  </span>
                  <span className="text-slate-400 font-bold ml-2 text-xl italic leading-none block mt-2">
                    so'm / {plan.pricePeriod}
                  </span>
                </div>
                <ul className="space-y-4 mb-12 text-left">
                  {plan.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-center text-sm font-semibold text-slate-700">
                      <FaCheckCircle
                        className={`mr-3.5 text-lg ${plan.highlight ? "text-orange-500" : "text-teal-500"}`}
                      />{" "}
                      {feature}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => scrollToContact(plan.name)}
                  className={`w-full py-5 rounded-2xl cursor-pointer font-black transition-all text-lg ${plan.highlight ? "bg-orange-500 text-white hover:bg-orange-600 shadow-xl shadow-orange-100" : "bg-slate-900 text-white hover:bg-teal-700"}`}>
                  {plan.buttonText}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Contact Section */}
      <section ref={contactRef} id="contact" className="py-24 bg-white px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="bg-slate-900 rounded-[3.5rem] overflow-hidden grid lg:grid-cols-2 shadow-2xl">
            <div className="bg-teal-700 p-12 lg:p-20 text-white flex flex-col justify-between text-left">
              <div className="space-y-6">
                <h2 className="text-4xl font-black leading-tight">
                  Bepul demo <br /> so'rovini qoldiring
                </h2>
                <p className="text-teal-50 opacity-80 text-lg italic">
                  Markazingizni raqamlashtirishni bugundanoq boshlang.
                </p>
              </div>
              <div className="space-y-6 mt-12">
                <div className="flex items-center gap-5 text-xl font-bold">
                  <FaPhoneAlt className="text-teal-300" /> +998 91 011 83 53
                </div>
                <div className="flex items-center gap-5 text-xl font-bold">
                  <FaEnvelope className="text-teal-300" /> @zukkoma_helper
                </div>
                {formData.plan !== "Tanlanmagan" && (
                  <div className="bg-teal-800/50 p-3 rounded-xl border border-teal-400/30 text-sm">
                    Tanlangan tarif: <b>{formData.plan}</b>
                  </div>
                )}
              </div>
            </div>
            <div className="p-12 lg:p-20 bg-white">
              <form
                onSubmit={handleSendMessage}
                className="space-y-6 text-left">
                <div className="space-y-2">
                  <label className="text-sm font-black text-slate-700 flex items-center gap-2">
                    <FaUserAlt className="text-teal-600" /> To'liq ismingiz
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Ali Valiyev"
                    className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:border-teal-500 outline-none transition-all shadow-inner"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-black text-slate-700 flex items-center gap-2">
                    <FaPhoneAlt className="text-teal-600" /> Telefon raqam
                  </label>
                  <div className="relative flex items-center">
                    {/* +998 qismi o'zgarmas prefiks sifatida */}
                    <span className="absolute left-6 text-slate-500 font-bold select-none">
                      +998
                    </span>
                    <input
                      required
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => {
                        // Faqat raqamlarni olamiz
                        let value = e.target.value.replace(/\D/g, "");

                        // Uzunligini 9 ta raqam bilan cheklaymiz
                        if (value.length > 9) value = value.slice(0, 9);

                        // Formatlash: (90) 123-45-67
                        let formattedValue = "";
                        if (value.length > 0) {
                          if (value.length <= 2) {
                            formattedValue = `(${value}`;
                          } else if (value.length <= 5) {
                            formattedValue = `(${value.slice(0, 2)}) ${value.slice(2)}`;
                          } else if (value.length <= 7) {
                            formattedValue = `(${value.slice(0, 2)}) ${value.slice(2, 5)}-${value.slice(5)}`;
                          } else {
                            formattedValue = `(${value.slice(0, 2)}) ${value.slice(2, 5)}-${value.slice(5, 7)}-${value.slice(7, 9)}`;
                          }
                        }

                        setFormData({ ...formData, phone: formattedValue });
                      }}
                      placeholder="(90) 123-45-67"
                      className="w-full pl-20 pr-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:border-teal-500 outline-none transition-all shadow-inner font-bold text-slate-700"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-black text-slate-700 flex items-center gap-2">
                    <FaSchool className="text-teal-600" /> O'quv markaz nomi
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.centerName}
                    onChange={(e) =>
                      setFormData({ ...formData, centerName: e.target.value })
                    }
                    placeholder="Zukkoma Academy"
                    className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:border-teal-500 outline-none transition-all shadow-inner"
                  />
                </div>
                <button
                  disabled={loading}
                  type="submit"
                  className="w-full cursor-pointer bg-slate-900 text-white py-5 rounded-2xl font-black text-xl hover:bg-teal-600 transition-all shadow-xl shadow-slate-200 mt-4 disabled:opacity-50">
                  {loading ? "Yuborilmoqda..." : "Ariza yuborish"}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 7. Footer */}
      <footer className="bg-slate-950 text-slate-400 pt-24 pb-12 px-6 text-left">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1 space-y-6">
            <h3 className="text-white text-3xl font-black tracking-tighter">
              Zukkoma
            </h3>
            <p className="text-sm leading-relaxed opacity-80">
              O'quv markazlarini raqamlashtirish bo'yicha O'zbekistondagi
              yetakchi LMS platformasi.
            </p>
            <div className="flex space-x-4">
              {[
                {
                  Icon: FaPhoneAlt,
                  link: "tel:+998910118353",
                  title: "Qo'ng'iroq qilish",
                },
                {
                  Icon: FaEnvelope,
                  link: "https://t.me/zukkoma_helper",
                  title: "Telegram yordamchi",
                },
                {
                  Icon: FaMapMarkerAlt,
                  link: "#",
                  title: "Manzilimiz",
                },
              ].map((item, idx) => (
                <a
                  key={idx}
                  href={item.link}
                  target={item.link.startsWith("http") ? "_blank" : "_self"}
                  rel="noreferrer"
                  title={item.title}
                  className="w-10 h-10 rounded-2xl bg-slate-900 flex items-center justify-center hover:bg-teal-600 transition cursor-pointer">
                  <item.Icon size={18} className="text-white" />
                </a>
              ))}
            </div>
          </div>

          {[
            {
              title: "Xizmatlar",
              links: [
                "LMS Tizimi",
                "CRM Tizimi",
                "Tizim Integratsiya",
                "SMS integratsiya",
              ],
            },
            {
              title: "Aloqa",
              links: [
                "Loyiha koordinatori",
                "Ommaviy offetra",
                "Sertifikatlar",
                "Manzilimiz",
              ],
            },
          ].map((column, idx) => (
            <div key={idx}>
              <h4 className="text-white font-bold mb-7 text-lg">
                {column.title}
              </h4>
              <ul className="space-y-4 text-sm hover:[&_a]:text-teal-400">
                {column.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="transition">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="max-w-7xl mx-auto pt-8 border-t border-slate-900 text-center text-xs tracking-wider opacity-50 uppercase font-medium">
          © 2026 Zukkoma LMS. Barcha huquqlar himoyalangan.
        </div>
      </footer>
    </div>
  );
};

export default Mainsection;
