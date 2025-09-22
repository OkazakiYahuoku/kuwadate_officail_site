"use client";

import { motion } from "framer-motion";
import { BookOpen, Users, Lightbulb, Target } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function About() {
  const features = [
    {
      icon: BookOpen,
      title: "学びの場",
      description: "多様な分野の学習機会を提供し、個人の成長をサポートします。"
    },
    {
      icon: Users,
      title: "コミュニティ",
      description: "同じ志を持つ仲間と出会い、共に成長できる環境を作ります。"
    },
    {
      icon: Lightbulb,
      title: "アイデア実現",
      description: "「やってみたい」を形にするためのサポートを行います。"
    },
    {
      icon: Target,
      title: "目標達成",
      description: "一人ひとりの目標達成に向けて、みんなで応援します。"
    }
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 bg-gradient-to-r from-orange-600 to-teal-600 bg-clip-text text-transparent">
            KUWADATEとは
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            岡山県総社市を拠点とする学習型コミュニティです。<br />
            年齢や職業を問わず、学びたい気持ちを持つすべての人が集まり、
            お互いを高め合える場所を目指しています。
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ y: 100, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.05 }}
            >
              <Card className="h-full bg-white/70 backdrop-blur-sm border border-orange-100 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="p-8 text-center">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-orange-400 to-teal-500 rounded-2xl mb-6"
                  >
                    <feature.icon className="w-8 h-8 text-white" />
                  </motion.div>
                  <h3 className="text-xl font-bold mb-4 text-gray-900">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Mission Statement */}
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Card className="bg-gradient-to-r from-orange-100 via-white to-teal-100 border-2 border-orange-200 shadow-xl">
            <CardContent className="p-12">
              <h3 className="text-2xl font-bold mb-6 text-gray-900">私たちのミッション</h3>
              <p className="text-lg text-gray-700 leading-relaxed max-w-4xl mx-auto">
                総社市から始まる学習の輪を、一人ひとりの「やってみたい」を大切にしながら広げていく。
                そして、学びを通じて地域を元気にし、みんなで成長し続けるコミュニティを作ることです。
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}