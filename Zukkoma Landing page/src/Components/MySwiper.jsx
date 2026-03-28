import React from 'react';
// React-icons paketidan kerakli ikonalarni import qilamiz
import {
    FaCheckCircle,
    FaPhoneAlt,
    FaRegEnvelope,
    FaFacebookF,
    FaInstagram,
    FaMapMarkerAlt
} from 'react-icons/fa';
import { AiOutlineGlobal } from 'react-icons/ai';

const ZukkomaLanding = () => {
    const plans = [
        {
            name: "Arzon",
            desc: "Kichik markazlar uchun",
            price: "4.990",
            features: ["100 tagacha talaba", "Baza funksiyalar", "Oddiy hisobotlar"],
            buttonText: "Tanlash",
            highlight: false
        },
        {
            name: "Qimmat",
            desc: "O'sayotgan bizneslar uchun",
            price: "8.500",
            features: ["500 tagacha talaba", "SMS xabarnomalar", "Moliya & CRM", "Podderjka 24/7"],
            buttonText: "Hozir boshlash",
            highlight: true
        },
        {
            name: "Pro",
            desc: "Yirik markazlar uchun",
            price: "9.990",
            features: ["Cheksiz talabalar", "Shaxsiy menejer", "API integratsiya"],
            buttonText: "Bog'lanish",
            highlight: false
        }
    ];

    return (
        <div className="min-h-screen bg-[#F8FAFC] font-sans">
            {/* Navbar */}
            <nav className="flex items-center justify-between px-6 py-4 bg-white sticky top-0 z-50 shadow-sm">
                <div className="text-2xl font-bold text-teal-600">Zukkoma</div>
                <div className="hidden md:flex space-x-8 text-sm font-medium text-slate-600">
                    <a href="#" className="text-teal-600 border-b-2 border-teal-600">Asosiy</a>
                    <a href="#" className="hover:text-teal-600 transition">Tariflar</a>
                    <a href="#" className="hover:text-teal-600 transition">Biz haqimizda</a>
                    <a href="#" className="hover:text-teal-600 transition">Blog</a>
                </div>
                <div className="flex items-center space-x-4">
                    <button className="text-sm font-medium text-slate-600">Kirish</button>
                    <button className="bg-teal-700 text-white px-5 py-2 rounded-lg text-sm hover:bg-teal-800 transition">
                        Ro'yxatdan o'tish
                    </button>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="py-20 px-6 text-center max-w-4xl mx-auto">
                <span className="bg-teal-50 text-teal-700 px-4 py-1 rounded-full text-xs font-semibold mb-4 inline-block">
                    YANGI AVLOD LMS TIZIMI
                </span>
                <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 leading-tight">
                    O'quv markazingizni <span className="text-teal-500 underline decoration-2">aqlli</span> boshqaring
                </h1>
                <p className="text-slate-600 text-lg mb-10 max-w-2xl mx-auto">
                    Zukkoma bilan talabalar davomati, to'lovlar va hisobotlarni bir joyda, shaffof va oson amalga oshiring.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                    <button className="bg-teal-700 text-white px-8 py-4 rounded-xl font-bold hover:bg-teal-800 transition shadow-lg shadow-teal-200">
                        Bepul boshlash
                    </button>
                    <button className="border border-slate-200 px-8 py-4 rounded-xl font-bold hover:bg-white hover:border-teal-500 transition">
                        Demo ko'rish
                    </button>
                </div>
            </section>

            {/* Pricing Section */}
            <section className="py-20 px-6 bg-white/50">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-slate-900 mb-4">Oson narxlar rejasi</h2>
                    <p className="text-slate-500">Markazingiz hajmidan kelib chiqib mos tarifni tanlang</p>
                </div>

                <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 items-center">
                    {plans.map((plan, i) => (
                        <div
                            key={i}
                            className={`relative p-8 rounded-3xl transition-all duration-500 ${plan.highlight
                                ? 'bg-white shadow-2xl border-2 border-orange-400 scale-105 z-10'
                                : 'bg-white border border-slate-100 hover:shadow-xl'
                                }`}
                        >
                            {plan.highlight && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-orange-500 text-white text-xs font-bold px-4 py-1 rounded-full uppercase">
                                    Ommabop
                                </div>
                            )}
                            <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                            <p className="text-sm text-slate-500 mb-6">{plan.desc}</p>
                            <div className="mb-8">
                                <span className="text-4xl font-black text-slate-900">{plan.price}</span>
                                <span className="text-slate-500 font-medium ml-1 text-lg">so'm / oy</span>
                            </div>
                            <ul className="space-y-4 mb-10 text-slate-600">
                                {plan.features.map((feat, j) => (
                                    <li key={j} className="flex items-center text-sm">
                                        <FaCheckCircle className={`mr-3 flex-shrink-0 ${plan.highlight ? 'text-orange-500' : 'text-teal-500'}`} />
                                        {feat}
                                    </li>
                                ))}
                            </ul>
                            <button className={`w-full py-4 rounded-xl font-bold transition shadow-md ${plan.highlight
                                ? 'bg-orange-500 text-white hover:bg-orange-600'
                                : 'bg-white border border-teal-600 text-teal-700 hover:bg-teal-50'
                                }`}>
                                {plan.buttonText}
                            </button>
                        </div>
                    ))}
                </div>
            </section>

            {/* Footer / Contact Section */}
            <footer className="bg-[#0F172A] text-slate-400 pt-20 pb-10 px-6">
                <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1">
                        <h3 className="text-white text-2xl font-bold mb-6">Zukkoma</h3>
                        <p className="text-sm leading-relaxed mb-6">
                            O'quv markazlarini raqamlashtirish bo'yicha eng ishonchli hamkor.
                        </p>
                        <div className="flex space-x-4">
                            <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 text-white cursor-pointer transition">
                                <FaFacebookF size={18} />
                            </div>
                            <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-pink-600 text-white cursor-pointer transition">
                                <FaInstagram size={18} />
                            </div>
                            <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-teal-600 text-white cursor-pointer transition">
                                <AiOutlineGlobal size={18} />
                            </div>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Xizmatlar</h4>
                        <ul className="space-y-4 text-sm hover:text-white cursor-pointer">
                            <li>LMS Tizimi</li>
                            <li>CRM Boshqaruvi</li>
                            <li>Moliya va Audit</li>
                            <li>Avtomatik SMS</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Kompaniya</h4>
                        <ul className="space-y-4 text-sm hover:text-white cursor-pointer">
                            <li>Biz haqimizda</li>
                            <li>Biz bilan bog'lanish</li>
                            <li>Maxfiylik siyosati</li>
                            <li>Foydalanish shartlari</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Bog'lanish</h4>
                        <ul className="space-y-4 text-sm">
                            <li className="flex items-center"><FaPhoneAlt className="mr-3 text-teal-500" /> +998 90 123 45 67</li>
                            <li className="flex items-center"><FaRegEnvelope className="mr-3 text-teal-500" /> info@zukkoma.uz</li>
                            <li className="flex items-center"><FaMapMarkerAlt className="mr-3 text-teal-500" /> Toshkent sh, Yunusobod 4-mavze</li>
                        </ul>
                    </div>
                </div>

                <div className="max-w-6xl mx-auto pt-8 border-t border-slate-800 text-center text-xs tracking-wider">
                    © 2026 ZUKKOMA LMS. BARCHA HUQUQLAR HIMOYALANGAN.
                </div>
            </footer>
        </div>
    );
};

export default ZukkomaLanding;