import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { HeroSection } from "@/components/sections/hero-section";
import { StatsSection } from "@/components/sections/stats-section";
import { ServiceCard } from "@/components/sections/service-card";
import { CaseCard } from "@/components/sections/case-card";
import { ArticleCard } from "@/components/sections/article-card";
import { services } from "@/data/services";
import { getFeaturedCases } from "@/data/cases";
import { getFeaturedArticles } from "@/data/news";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <HeroSection
        title="AI搜索 优化专家"
        subtitle="利用人工智能技术，为您的企业提供智能化的搜索引擎优化解决方案，提升品牌在线影响力，实现业务增长"
        ctaButtons={[
          {
            text: "免费咨询",
            href: "/contact",
            variant: "primary"
          },
          {
            text: "了解更多",
            href: "/services",
            variant: "outline"
          }
        ]}
      />

      {/* Stats Section */}
      <StatsSection />

      {/* Featured Cases Section */}
      <section className="section-padding bg-gray-50">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              成功案例
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              看看我们如何帮助不同行业的企业实现SEO目标，通过AI技术获得显著的业务增长
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {getFeaturedCases().slice(0, 2).map((caseStudy) => (
              <CaseCard
                key={caseStudy.id}
                caseStudy={caseStudy}
                featured={true}
              />
            ))}
          </div>

          <div className="text-center">
            <Link href="/cases">
              <Button size="lg">
                查看所有案例
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </Container>
      </section>

      {/* Services Preview */}
      <section className="section-padding">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              我们的核心服务
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              基于人工智能技术的专业SEO服务，为您的企业提供全面的搜索优化解决方案
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <ServiceCard
                key={service.id}
                title={service.name}
                description={service.description}
                icon={service.icon}
                features={service.features.slice(0, 4)} // 只显示前4个特性
                link={`/services/${service.slug}`}
                highlighted={index === 0}
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/services">
              <Button size="lg">
                查看所有服务
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </Container>
      </section>

      {/* Latest News Section */}
      <section className="section-padding">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              最新资讯
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              获取最新的AI搜索优化技术动态、行业洞察和公司新闻
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {getFeaturedArticles(3).map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
                featured={false}
              />
            ))}
          </div>

          <div className="text-center">
            <Link href="/news">
              <Button size="lg">
                查看所有文章
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
