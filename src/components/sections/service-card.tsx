"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Search, Edit, BarChart, Zap } from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: string;
  features: string[];
  link: string;
  price?: string;
  highlighted?: boolean;
}

const iconMap = {
  search: Search,
  edit: Edit,
  chart: BarChart,
  zap: Zap,
};

export function ServiceCard({ 
  title, 
  description, 
  icon, 
  features, 
  link, 
  price,
  highlighted = false 
}: ServiceCardProps) {
  const IconComponent = iconMap[icon as keyof typeof iconMap] || Search;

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
        ${highlighted ? 'ring-2 ring-primary-500 shadow-lg' : ''}
      `}>
        <CardHeader className="text-center pb-4">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ duration: 0.3 }}
            className={`
              w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center
              ${highlighted 
                ? 'bg-gradient-to-r from-primary-500 to-secondary-500' 
                : 'bg-primary-100'
              }
            `}
          >
            <IconComponent className={`
              w-8 h-8 
              ${highlighted ? 'text-white' : 'text-primary-600'}
            `} />
          </motion.div>
          
          <CardTitle className="text-xl mb-2">{title}</CardTitle>
          <CardDescription className="text-base leading-relaxed">
            {description}
          </CardDescription>
          
          {price && (
            <div className="mt-4">
              <span className="text-2xl font-bold text-primary-600">{price}</span>
              <span className="text-gray-500 ml-1">起</span>
            </div>
          )}
        </CardHeader>

        <CardContent className="pt-0">
          <div className="space-y-3 mb-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-start space-x-3"
              >
                <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0" />
                <span className="text-gray-600 text-sm leading-relaxed">{feature}</span>
              </motion.div>
            ))}
          </div>

          <Link href={link} className="block">
            <Button 
              className="w-full group" 
              variant={highlighted ? "primary" : "outline"}
            >
              了解详情
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </CardContent>
      </Card>
    </motion.div>
  );
}