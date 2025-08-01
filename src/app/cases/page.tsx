"use client";

"use client";

import React, { useState } from "react";
import { Container } from "@/components/layout/container";
import { CaseCard } from "@/components/sections/case-card";
import { Button } from "@/components/ui/button";
import { cases, getFeaturedCases } from "@/data/cases";
import { Filter, Search, TrendingUp, Users, Globe, Zap } from "lucide-react";

export default function CasesPage() {
  const [selectedIndustry, setSelectedIndustry] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState<string>("");

  const industries = ["all", "电子商务", "科技服务", "制造业", "国际贸易"];
  const featuredCases = getFeaturedCases();

  const filteredCases = cases.filter(caseStudy => {
    const matchesIndustry = selectedIndustry === "all" || caseStudy.client.industry === selectedIndustry;
    const matchesSearch = searchTerm === "" || 
      caseStudy.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      caseStudy.client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      caseStudy.technologies.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return matchesIndustry && matchesSearch;
  });

  const stats = [
    {
      icon: TrendingUp,
      value: "500+",
      label: "成功案例",
      description: "累计服务企业数量"
    },
    {
      icon: Users,
      value: "98%",
      label: "客户满意度",
      description: "客户续约率"
    },
    {
      icon: Globe,
      value: "50+",
      label: "覆盖行业",
      description: "服务行业范围"
    },
    {
      icon: Zap,
      value: "300%",
      label: "平均提升",
      description: "流量增长幅度"
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-r from-gray-50 to-blue-50">
        <Container>
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
              成功案例
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              探索我们如何帮助不同行业的企业实现SEO目标，通过AI技术驱动的解决方案
              获得显著的业务增长和品牌影响力提升。
            </p>
          </div>
        </Container>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <Container>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="text-center">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-primary-600" />
                  </div>
                  <div className="text-3xl font-bold text-primary-600 mb-2">
                    {stat.value}
                  </div>
                  <h3 className="text-lg font-semibold mb-1">{stat.label}</h3>
                  <p className="text-sm text-gray-600">{stat.description}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Featured Cases */}
      {featuredCases.length > 0 && (
        <section className="section-padding bg-gray-50">
          <Container>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                精选案例
              </h2>
              <p className="text-xl text-gray-600">
                我们最具代表性的成功案例，展示AI搜索优化的强大效果
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {featuredCases.map((caseStudy) => (
                <CaseCard
                  key={caseStudy.id}
                  caseStudy={caseStudy}
                  featured={true}
                />
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* All Cases */}
      <section className="section-padding">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              全部案例
            </h2>
            <p className="text-xl text-gray-600">
              浏览我们在不同行业的成功实践
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-col lg:flex-row gap-4 mb-12">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="搜索案例、公司或技术..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            {/* Industry Filter */}
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-gray-500" />
              <select
                value={selectedIndustry}
                onChange={(e) => setSelectedIndustry(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {industries.map((industry) => (
                  <option key={industry} value={industry}>
                    {industry === "all" ? "所有行业" : industry}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Cases Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCases.map((caseStudy) => (
              <CaseCard
                key={caseStudy.id}
                caseStudy={caseStudy}
                featured={false}
              />
            ))}
          </div>

          {filteredCases.length === 0 && (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">未找到匹配的案例</h3>
              <p className="text-gray-600 mb-6">
                请尝试调整搜索条件或选择不同的行业分类
              </p>
              <Button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedIndustry("all");
                }}
                variant="outline"
              >
                重置筛选
              </Button>
            </div>
          )}
        </Container>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-600 text-white">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              准备创造您的成功案例？
            </h2>
            <p className="text-xl mb-8 text-primary-100">
              让我们的AI搜索优化专家为您制定专属的解决方案，
              实现与这些成功案例同样出色的效果。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary">
                免费咨询
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary-600">
                查看服务
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}