"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingUp, Building, Clock } from "lucide-react";
import { CaseStudy } from "@/lib/types";

interface CaseCardProps {
  caseStudy: CaseStudy;
  featured?: boolean;
}

export function CaseCard({ caseStudy, featured = false }: CaseCardProps) {
  const bestResult = caseStudy.results.reduce((best, current) => {
    const currentImprovement = parseInt(current.improvement.replace(/[^0-9]/g, ''));
    const bestImprovement = parseInt(best.improvement.replace(/[^0-9]/g, ''));
    return currentImprovement > bestImprovement ? current : best;
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className="h-full"
    >
      <Card className={`
        h-full transition-all duration-300 hover:shadow-xl
        ${featured ? 'ring-2 ring-primary-500 shadow-lg' : ''}
      `}>
        <CardHeader className="pb-4">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                <Building className="w-6 h-6 text-gray-600" />
              </div>
              <div>
                <h4 className="font-semibold text-sm">{caseStudy.client.name}</h4>
                <p className="text-xs text-gray-500">{caseStudy.client.industry}</p>
              </div>
            </div>
            {featured && (
              <span className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded-full">
                精选案例
              </span>
            )}
          </div>
          
          <CardTitle className="text-lg leading-tight mb-2">
            {caseStudy.title}
          </CardTitle>
          <CardDescription className="text-sm leading-relaxed">
            {caseStudy.challenge.slice(0, 120)}...
          </CardDescription>
        </CardHeader>

        <CardContent className="pt-0">
          {/* 关键结果展示 */}
          <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-lg p-4 mb-6">
            <div className="flex items-center space-x-2 mb-2">
              <TrendingUp className="w-4 h-4 text-primary-600" />
              <span className="text-sm font-medium text-primary-700">关键成果</span>
            </div>
            <div className="flex items-baseline space-x-2">
              <span className="text-2xl font-bold text-primary-600">
                {bestResult.improvement}
              </span>
              <span className="text-sm text-gray-600">{bestResult.metric}</span>
            </div>
          </div>

          {/* 技术标签 */}
          <div className="flex flex-wrap gap-2 mb-6">
            {caseStudy.technologies.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
              >
                {tech}
              </span>
            ))}
            {caseStudy.technologies.length > 3 && (
              <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                +{caseStudy.technologies.length - 3}
              </span>
            )}
          </div>

          {/* 项目信息 */}
          <div className="flex items-center justify-between text-sm text-gray-500 mb-6">
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{caseStudy.duration}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Building className="w-4 h-4" />
              <span>{caseStudy.client.size}</span>
            </div>
          </div>

          {/* 客户评价预览 */}
          <blockquote className="text-sm text-gray-600 italic mb-6 border-l-4 border-primary-200 pl-4">
            &ldquo;{caseStudy.testimonial.quote.slice(0, 80)}...&rdquo;
            <footer className="text-xs text-gray-500 mt-1">
              — {caseStudy.testimonial.author}, {caseStudy.testimonial.position}
            </footer>
          </blockquote>

          <Link href={`/cases/${caseStudy.slug}`} className="block">
            <Button 
              className="w-full group" 
              variant={featured ? "primary" : "outline"}
            >
              查看详情
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </CardContent>
      </Card>
    </motion.div>
  );
}