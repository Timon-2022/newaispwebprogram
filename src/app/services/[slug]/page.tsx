import { notFound } from "next/navigation";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getServiceBySlug, services } from "@/data/services";
import { CheckCircle, ArrowRight, Star, Users, TrendingUp } from "lucide-react";
import Link from "next/link";

interface ServicePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  
  if (!service) {
    return {
      title: "服务未找到 - AISP",
    };
  }

  return {
    title: `${service.name} - AISP AI搜索优化专家`,
    description: service.longDescription,
    keywords: [service.name, "AI搜索优化", "SEO", "人工智能"],
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-r from-primary-50 to-secondary-50">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
              {service.name}
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              {service.longDescription}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg">
                立即咨询
              </Button>
              <Button size="lg" variant="outline">
                查看案例
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Service Details */}
      <section className="section-padding">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Features */}
              <div className="mb-12">
                <h2 className="text-3xl font-bold mb-8">核心功能</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-start space-x-3">
                      <CheckCircle className="w-6 h-6 text-primary-600 mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="font-semibold mb-1">{feature}</h3>
                        <p className="text-gray-600 text-sm">
                          专业的{feature.toLowerCase()}服务，确保最佳效果
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Benefits */}
              <div className="mb-12">
                <h2 className="text-3xl font-bold mb-8">服务优势</h2>
                <div className="space-y-6">
                  {service.benefits.map((benefit, benefitIndex) => (
                    <div key={benefit} className="flex items-start space-x-4 p-6 bg-gray-50 rounded-lg">
                      <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-primary-600 font-bold text-sm">{benefitIndex + 1}</span>
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">{benefit}</h3>
                        <p className="text-gray-600 text-sm">
                          通过{benefit}，我们帮助企业实现搜索引擎优化目标，提升在线影响力。
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Use Cases */}
              <div>
                <h2 className="text-3xl font-bold mb-8">应用场景</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {service.useCases.map((useCase) => (
                    <Card key={useCase.title}>
                      <CardHeader>
                        <CardTitle className="text-lg">{useCase.title}</CardTitle>
                        <CardDescription>
                          <span className="inline-block px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded-full mb-2">
                            {useCase.industry}
                          </span>
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-600 text-sm">{useCase.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              {/* Pricing Card */}
              <Card className="mb-8 sticky top-24">
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl">服务价格</CardTitle>
                  <div className="text-3xl font-bold text-primary-600">
                    {service.pricing.startingPrice}
                  </div>
                  <CardDescription>{service.pricing.pricingModel}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-yellow-500" />
                      <span className="text-sm">专业团队服务</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4 text-blue-500" />
                      <span className="text-sm">一对一客户经理</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="w-4 h-4 text-green-500" />
                      <span className="text-sm">效果监控报告</span>
                    </div>
                  </div>
                  
                  <Button className="w-full" size="lg">
                    立即购买
                  </Button>
                  
                  <Button variant="outline" className="w-full">
                    免费咨询
                  </Button>
                </CardContent>
              </Card>

              {/* Related Services */}
              <Card>
                <CardHeader>
                  <CardTitle>相关服务</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {services
                      .filter(s => s.id !== service.id)
                      .slice(0, 3)
                      .map((relatedService) => (
                        <Link
                          key={relatedService.id}
                          href={`/services/${relatedService.slug}`}
                          className="block p-3 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="font-medium text-sm">{relatedService.name}</h4>
                              <p className="text-xs text-gray-600 mt-1">
                                {relatedService.description.slice(0, 50)}...
                              </p>
                            </div>
                            <ArrowRight className="w-4 h-4 text-gray-400" />
                          </div>
                        </Link>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gray-50">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              准备开始使用{service.name}？
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              联系我们的专家团队，获取个性化的解决方案和专业建议
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg">
                立即咨询
              </Button>
              <Button size="lg" variant="outline">
                查看更多案例
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}