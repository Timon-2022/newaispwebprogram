import { Container } from "@/components/layout/container";
import { ServiceCard } from "@/components/sections/service-card";
import { services } from "@/data/services";
import { Button } from "@/components/ui/button";
import { CheckCircle, Star, Users, Award } from "lucide-react";

export const metadata = {
  title: "服务 - AISP AI搜索优化专家",
  description: "了解AISP提供的专业AI搜索优化服务，包括智能SEO优化、内容生成、数据分析等解决方案",
};

const benefits = [
  {
    icon: CheckCircle,
    title: "专业团队",
    description: "拥有多年SEO经验的专业团队，深度理解搜索引擎算法"
  },
  {
    icon: Star,
    title: "AI技术",
    description: "采用最新的人工智能技术，提供智能化的优化方案"
  },
  {
    icon: Users,
    title: "定制服务",
    description: "根据企业需求提供个性化的SEO解决方案"
  },
  {
    icon: Award,
    title: "效果保证",
    description: "承诺显著提升搜索排名和网站流量"
  }
];

export default function ServicesPage() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-r from-gray-50 to-blue-50">
        <Container>
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
              专业的AI搜索优化服务
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              我们提供全方位的AI驱动搜索引擎优化解决方案，帮助企业在数字化时代获得竞争优势，
              实现品牌价值最大化和业务持续增长。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg">
                免费咨询
              </Button>
              <Button size="lg" variant="outline">
                查看案例
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Services Grid */}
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard
                key={service.id}
                title={service.name}
                description={service.description}
                icon={service.icon}
                features={service.features}
                link={`/services/${service.slug}`}
                price={service.pricing.startingPrice}
                highlighted={index === 0} // 突出显示第一个服务
              />
            ))}
          </div>
        </Container>
      </section>

      {/* Benefits Section */}
      <section className="section-padding bg-gray-50">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              为什么选择AISP
            </h2>
            <p className="text-xl text-gray-600">
              我们的优势让您的SEO投资获得最大回报
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div key={benefit.title} className="text-center">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-primary-600" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-600 text-white">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              准备开始您的SEO优化之旅？
            </h2>
            <p className="text-xl mb-8 text-primary-100">
              联系我们的专家团队，获取免费的SEO分析报告和个性化优化方案
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary">
                免费SEO分析
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary-600">
                预约咨询
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}