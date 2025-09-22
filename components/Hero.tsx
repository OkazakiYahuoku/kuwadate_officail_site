"use client";

import { motion } from "framer-motion";
import { ArrowDown, Sparkles, Users, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            className="mb-8"
          >
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-orange-100 to-teal-100 rounded-full px-6 py-3 mb-6"
            >
              <Sparkles className="w-5 h-5 text-orange-500" />
              <span className="text-sm font-medium text-gray-700">岡山県総社市の学習型コミュニティ</span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 font-noto-sans-jp">
              <span className="block text-gray-900 mb-2">そうじゃ</span>
              <span className="block bg-gradient-to-r from-orange-600 via-orange-500 to-teal-500 bg-clip-text text-transparent">
                チャレンジラボ
              </span>
              <span className="block text-5xl sm:text-6xl lg:text-8xl tracking-wider font-black bg-gradient-to-r from-teal-600 to-orange-600 bg-clip-text text-transparent">
                KUWADATE
              </span>
            </h1>

            <motion.p
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-xl sm:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed"
            >
              共に学び、共に成長する場所<br />
              <span className="text-lg text-gray-500">あなたの「やってみたい」を応援します</span>
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
          >
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-orange-500 to-teal-500 hover:from-orange-600 hover:to-teal-600 text-white px-8 py-4 text-lg rounded-full transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <Users className="w-5 h-5 mr-2" />
              コミュニティに参加
            </Button>
            
            <Button 
              variant="outline" 
              size="lg" 
              className="border-2 border-orange-300 text-orange-600 hover:bg-orange-50 px-8 py-4 text-lg rounded-full transform hover:scale-105 transition-all duration-300"
            >
              <Heart className="w-5 h-5 mr-2" />
              活動について知る
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-16"
          >
            {[
              { number: "100+", label: "メンバー数", icon: Users },
              { number: "50+", label: "開催イベント", icon: Sparkles },
              { number: "3年", label: "活動実績", icon: Heart },
            ].map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-orange-100 shadow-lg"
              >
                <stat.icon className="w-8 h-8 text-orange-500 mx-auto mb-3" />
                <div className="text-3xl font-bold text-gray-900 mb-1">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-orange-500"
          >
            <ArrowDown size={32} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}