"use client";

import { motion } from "framer-motion";
import { Instagram as InstagramIcon, ExternalLink, Heart, MessageCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Instagram() {
  // Mock Instagram posts data
  const instagramPosts = [
    {
      id: 1,
      image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400",
      caption: "今日のワークショップの様子です！みんな真剣に取り組んでいました。",
      likes: 42,
      comments: 8,
      date: "2日前"
    },
    {
      id: 2,
      image: "https://images.pexels.com/photos/3184325/pexels-photo-3184325.jpeg?auto=compress&cs=tinysrgb&w=400",
      caption: "新しいメンバーも加わって、ますます賑やかになってきました！",
      likes: 38,
      comments: 12,
      date: "5日前"
    },
    {
      id: 3,
      image: "https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=400",
      caption: "プレゼンテーション大会での一コマ。素晴らしい発表でした！",
      likes: 55,
      comments: 15,
      date: "1週間前"
    },
    {
      id: 4,
      image: "https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=400",
      caption: "交流カフェタイム☕ 新しいアイデアが生まれる瞬間です！",
      likes: 31,
      comments: 6,
      date: "1週間前"
    }
  ];

  return (
    <section id="instagram" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center mb-6">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-pink-500 to-purple-600 p-4 rounded-2xl mr-4"
            >
              <InstagramIcon className="w-8 h-8 text-white" />
            </motion.div>
            <h2 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              Instagram
            </h2>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
            KUWADATEの日常や活動の様子をInstagramで発信しています。
          </p>
          <Button
            className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:shadow-xl transition-all duration-300"
            onClick={() => window.open("https://www.instagram.com/monjunochie.324/", "_blank")}
          >
            <InstagramIcon className="w-5 h-5 mr-2" />
            @monjunochie.324をフォロー
            <ExternalLink className="w-4 h-4 ml-2" />
          </Button>
        </motion.div>

        {/* Instagram Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {instagramPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ y: 100, opacity: 0, scale: 0.8 }}
              whileInView={{ y: 0, opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <Card className="overflow-hidden bg-white shadow-lg hover:shadow-xl transition-all duration-300 group">
                <div className="relative overflow-hidden">
                  <img
                    src={post.image}
                    alt={`Instagram post ${post.id}`}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileHover={{ scale: 1 }}
                      className="bg-white/90 backdrop-blur-sm rounded-full p-3"
                    >
                      <InstagramIcon className="w-6 h-6 text-pink-500" />
                    </motion.div>
                  </div>
                </div>
                <CardContent className="p-4">
                  <p className="text-sm text-gray-700 mb-3 line-clamp-2">{post.caption}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center">
                        <Heart className="w-4 h-4 mr-1 text-red-500" />
                        <span>{post.likes}</span>
                      </div>
                      <div className="flex items-center">
                        <MessageCircle className="w-4 h-4 mr-1 text-blue-500" />
                        <span>{post.comments}</span>
                      </div>
                    </div>
                    <span>{post.date}</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Presented by MONJUnoCHIE */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Card className="bg-gradient-to-r from-purple-100 to-pink-100 border-2 border-purple-200 shadow-xl">
            <CardContent className="p-8">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="inline-flex items-center space-x-3 mb-4"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">M</span>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Presented by</p>
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    MONJUnoCHIE
                  </h3>
                </div>
              </motion.div>
              <p className="text-gray-700 leading-relaxed">
                KUWADATEの活動は、MONJUnoCHIEによってサポートされています。<br />
                コミュニティの成長と学びの場作りを一緒に応援してくださっています。
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}