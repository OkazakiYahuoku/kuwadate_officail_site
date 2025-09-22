"use client";

import { motion } from "framer-motion";
import { Heart, Instagram, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Logo & Description */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-teal-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">K</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">KUWADATE</h3>
                <p className="text-sm text-gray-400">そうじゃチャレンジラボ</p>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed mb-6">
              岡山県総社市の学習型コミュニティ。<br />
              共に学び、共に成長する場所として、<br />
              みなさんの「やってみたい」を応援します。
            </p>
            <div className="flex items-center text-sm text-gray-400">
              <Heart className="w-4 h-4 mr-2 text-red-400" />
              <span>Presented by MONJUnoCHIE</span>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold mb-6 text-orange-300">クイックリンク</h4>
            <ul className="space-y-3">
              {[
                { href: "#about", label: "KUWADATEとは" },
                { href: "#programs", label: "活動内容" },
                { href: "#instagram", label: "Instagram" },
                { href: "#contact", label: "お問い合わせ" },
              ].map((link) => (
                <li key={link.href}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 5, color: "#f97316" }}
                    className="text-gray-300 hover:text-orange-400 transition-all duration-300 inline-block"
                  >
                    {link.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold mb-6 text-teal-300">お問い合わせ</h4>
            <div className="space-y-4">
              <div className="flex items-center">
                <MapPin className="w-5 h-5 mr-3 text-gray-400" />
                <span className="text-gray-300">岡山県総社市</span>
              </div>
              <div className="flex items-center">
                <Mail className="w-5 h-5 mr-3 text-gray-400" />
                <span className="text-gray-300">info@kuwadate.jp</span>
              </div>
              <motion.a
                href="https://www.instagram.com/monjunochie.324/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                className="flex items-center text-gray-300 hover:text-pink-400 transition-colors duration-300"
              >
                <Instagram className="w-5 h-5 mr-3" />
                <span>@monjunochie.324</span>
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          viewport={{ once: true }}
          className="border-t border-gray-700 mt-12 pt-8 text-center"
        >
          <p className="text-gray-400 text-sm">
            © 2025 そうじゃチャレンジラボ KUWADATE. All rights reserved.
          </p>
          <p className="text-gray-500 text-xs mt-2">
            Made with <Heart className="w-3 h-3 inline text-red-400" /> by MONJUnoCHIE
          </p>
        </motion.div>
      </div>
    </footer>
  );
}