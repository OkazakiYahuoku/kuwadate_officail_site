"use client";

import { motion } from "framer-motion";
import { Calendar, Workflow as Workshop, Presentation, Coffee } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Programs() {
  const programs = [
    {
      icon: Workshop,
      title: "スキルアップワークショップ",
      description: "プログラミング、デザイン、マーケティングなど、実践的なスキルを学べるワークショップを定期開催しています。",
      frequency: "月2回開催",
      color: "from-orange-400 to-red-400"
    },
    {
      icon: Presentation,
      title: "プレゼンテーション大会",
      description: "自分の学びや経験をシェアし、プレゼン力を向上させる機会を提供しています。",
      frequency: "月1回開催",
      color: "from-teal-400 to-blue-400"
    },
    {
      icon: Coffee,
      title: "交流カフェ",
      description: "気軽にメンバー同士が交流できるカフェタイムで、新しい出会いとアイデアが生まれます。",
      frequency: "週1回開催",
      color: "from-purple-400 to-pink-400"
    },
    {
      icon: Calendar,
      title: "チャレンジ企画",
      description: "メンバーが提案する様々なチャレンジ企画を実現し、みんなで応援し合います。",
      frequency: "随時開催",
      color: "from-green-400 to-teal-400"
    }
  ];

  return (
    <section id="programs" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-orange-50 to-teal-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 bg-gradient-to-r from-orange-600 to-teal-600 bg-clip-text text-transparent">
            活動内容
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            多彩なプログラムを通じて、学び、成長し、つながる機会を提供しています。
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {programs.map((program, index) => (
            <motion.div
              key={index}
              initial={{ y: 100, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <Card className="h-full bg-white/80 backdrop-blur-sm border border-white shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-4">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${program.color} rounded-2xl`}
                    >
                      <program.icon className="w-8 h-8 text-white" />
                    </motion.div>
                    <span className="text-sm bg-gradient-to-r from-orange-100 to-teal-100 px-3 py-1 rounded-full text-gray-700 font-medium">
                      {program.frequency}
                    </span>
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900">
                    {program.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 leading-relaxed">
                    {program.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <Card className="bg-gradient-to-r from-orange-500 to-teal-500 border-none shadow-xl">
            <CardContent className="p-12">
              <h3 className="text-2xl font-bold mb-4 text-white">
                一緒に学びましょう！
              </h3>
              <p className="text-lg text-orange-100 mb-8 max-w-2xl mx-auto">
                あなたの「やってみたい」があれば、それが新しいプログラムになるかもしれません。
                まずは気軽に参加してみませんか？
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-orange-600 px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
              >
                参加申し込み
              </motion.button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}