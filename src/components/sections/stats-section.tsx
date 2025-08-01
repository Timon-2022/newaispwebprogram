"use client";

import React from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/layout/container";

const stats = [
  {
    number: "500+",
    label: "成功案例",
    description: "为企业提供专业SEO服务"
  },
  {
    number: "98%",
    label: "客户满意度",
    description: "获得客户一致好评"
  },
  {
    number: "300%",
    label: "平均流量提升",
    description: "显著提升网站访问量"
  },
  {
    number: "24/7",
    label: "技术支持",
    description: "全天候专业服务"
  }
];

export function StatsSection() {
  return (
    <section className="py-16 bg-white">
      <Container>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <motion.div
                initial={{ scale: 0.5 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.8, delay: index * 0.1 + 0.2 }}
                viewport={{ once: true }}
                className="text-4xl lg:text-5xl font-bold text-primary-600 mb-2"
              >
                {stat.number}
              </motion.div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                {stat.label}
              </h3>
              <p className="text-sm text-gray-600">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}