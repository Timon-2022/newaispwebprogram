"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PricingPlan } from "@/lib/types";
import { Check, Star, Zap } from "lucide-react";

interface PricingCardProps {
  plan: PricingPlan;
  index: number;
}

export function PricingCard({ plan, index }: PricingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className="h-full"
    >
      <Card className={`
        h-full transition-all duration-300 hover:shadow-xl relative overflow-hidden
        ${plan.highlighted 
          ? 'ring-2 ring-primary-500 shadow-lg scale-105' 
          : 'hover:shadow-lg'
        }
      `}>
        {/* Popular Badge */}
        {plan.highlighted && (
          <div className="absolute top-0 left-0 right-0">
            <div className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white text-center py-2 text-sm font-medium">
              <Star className="inline w-4 h-4 mr-1" />
              最受欢迎
            </div>
          </div>
        )}

        <CardHeader className={`text-center ${plan.highlighted ? 'pt-12' : 'pt-6'}`}>
          <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
          
          <div className="mb-4">
            {plan.price === '联系报价' ? (
              <div className="text-3xl font-bold text-primary-600">
                联系报价
              </div>
            ) : (
              <>
                <div className="text-4xl font-bold text-primary-600">
                  {plan.price}
                </div>
                <div className="text-gray-500 text-sm mt-1">
                  {plan.period}
                </div>
              </>
            )}
          </div>

          {/* Quick Benefits */}
          <div className="flex justify-center space-x-2 mb-4">
            {plan.name === '基础报告' && (
              <Badge variant="outline" className="text-xs">
                <Zap className="w-3 h-3 mr-1" />
                快速交付
              </Badge>
            )}
            {plan.name === '完整报告' && (
              <>
                <Badge variant="outline" className="text-xs">
                  <Star className="w-3 h-3 mr-1" />
                  深度分析
                </Badge>
                <Badge variant="outline" className="text-xs">
                  免费修订
                </Badge>
              </>
            )}
            {plan.name === '月度服务' && (
              <Badge variant="outline" className="text-xs">
                持续优化
              </Badge>
            )}
            {plan.name === '企业定制' && (
              <Badge variant="outline" className="text-xs">
                专属服务
              </Badge>
            )}
          </div>
        </CardHeader>

        <CardContent className="pt-0">
          {/* Features List */}
          <div className="space-y-3 mb-8">
            {plan.features.map((feature, featureIndex) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: (index * 0.1) + (featureIndex * 0.05) }}
                viewport={{ once: true }}
                className="flex items-start space-x-3"
              >
                <div className={`
                  w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5
                  ${plan.highlighted 
                    ? 'bg-primary-100' 
                    : 'bg-gray-100'
                  }
                `}>
                  <Check className={`
                    w-3 h-3 
                    ${plan.highlighted 
                      ? 'text-primary-600' 
                      : 'text-gray-600'
                    }
                  `} />
                </div>
                <span className="text-gray-700 text-sm leading-relaxed">
                  {feature}
                </span>
              </motion.div>
            ))}
          </div>

          {/* CTA Button */}
          <Link href={plan.ctaLink} className="block">
            <Button 
              className={`
                w-full text-base py-3
                ${plan.highlighted 
                  ? 'bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-700 hover:to-secondary-700' 
                  : ''
                }
              `}
              variant={plan.highlighted ? "primary" : "outline"}
              size="lg"
            >
              {plan.ctaText}
            </Button>
          </Link>

          {/* Additional Info */}
          <div className="mt-4 text-center">
            <p className="text-xs text-gray-500">
              {plan.name === '基础报告' && '适合初次SEO分析'}
              {plan.name === '完整报告' && '包含30天免费修订'}
              {plan.name === '月度服务' && '可随时取消订阅'}
              {plan.name === '企业定制' && '专业团队一对一服务'}
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}