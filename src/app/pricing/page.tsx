import { Container } from "@/components/layout/container";
import { PricingCard } from "@/components/sections/pricing-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { pricingPlans, addOnServices, faqs } from "@/data/pricing";
import { 
  Shield, 
  Clock, 
  Users, 
  Award, 
  Plus,
  Minus,
  ChevronDown,
  CheckCircle,
  Phone,
  Mail
} from "lucide-react";

export const metadata = {
  title: "价格方案 - AISP AI搜索优化专家",
  description: "查看AISP的AI搜索优化服务价格方案，从基础报告到企业定制，选择最适合您需求的SEO解决方案。",
  keywords: ["SEO价格", "搜索优化报价", "AI SEO服务", "网站优化费用"]
};

const guarantees = [
  {
    icon: Shield,
    title: "质量保证",
    description: "7天无理由退款保证"
  },
  {
    icon: Clock,
    title: "按时交付",
    description: "承诺在约定时间内交付"
  },
  {
    icon: Users,
    title: "专业团队",
    description: "经验丰富的SEO专家服务"
  },
  {
    icon: Award,
    title: "效果保障",
    description: "基于数据的优化建议"
  }
];

export default function PricingPage() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-r from-gray-50 to-blue-50">
        <Container>
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
              选择适合您的SEO方案
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              从基础分析到企业定制，我们提供多种AI驱动的搜索引擎优化解决方案，
              帮助您的网站获得更好的搜索排名和流量增长。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg">
                免费SEO检测
              </Button>
              <Button size="lg" variant="outline">
                联系专家咨询
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Pricing Plans */}
      <section className="section-padding">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              价格方案
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              透明的价格，专业的服务，选择最适合您业务需求的方案
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pricingPlans.map((plan, index) => (
              <PricingCard
                key={plan.name}
                plan={plan}
                index={index}
              />
            ))}
          </div>
        </Container>
      </section>

      {/* Add-on Services */}
      <section className="section-padding bg-gray-50">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              增值服务
            </h2>
            <p className="text-xl text-gray-600">
              根据您的特殊需求，选择额外的专业服务
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {addOnServices.map((service) => (
              <Card key={service.name} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Plus className="w-6 h-6 text-primary-600" />
                  </div>
                  <CardTitle className="text-lg">{service.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm mb-4">
                    {service.description}
                  </p>
                  <div className="text-2xl font-bold text-primary-600 mb-4">
                    {service.price}
                  </div>
                  <div className="text-xs text-gray-500">
                    适用于：{service.applicable.join('、')}方案
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Guarantees */}
      <section className="section-padding">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              我们的承诺
            </h2>
            <p className="text-xl text-gray-600">
              专业、可靠、值得信赖的SEO服务
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {guarantees.map((guarantee) => {
              const Icon = guarantee.icon;
              return (
                <div key={guarantee.title} className="text-center">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-primary-600" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{guarantee.title}</h3>
                  <p className="text-gray-600 text-sm">
                    {guarantee.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-gray-50">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              常见问题
            </h2>
            <p className="text-xl text-gray-600">
              关于我们服务的常见问题解答
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <Card key={index} className="overflow-hidden">
                  <CardHeader className="cursor-pointer hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg font-medium">
                        {faq.question}
                      </CardTitle>
                      <ChevronDown className="w-5 h-5 text-gray-500" />
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Comparison Table */}
      <section className="section-padding">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              方案对比
            </h2>
            <p className="text-xl text-gray-600">
              详细对比各方案的功能和服务内容
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse bg-white rounded-xl shadow-sm overflow-hidden">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left p-4 font-semibold">功能特性</th>
                  <th className="text-center p-4 font-semibold">基础报告</th>
                  <th className="text-center p-4 font-semibold bg-primary-50">完整报告</th>
                  <th className="text-center p-4 font-semibold">月度服务</th>
                  <th className="text-center p-4 font-semibold">企业定制</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: 'SEO基础分析', basic: true, premium: true, monthly: true, enterprise: true },
                  { feature: '关键词策略规划', basic: false, premium: true, monthly: true, enterprise: true },
                  { feature: '技术SEO审计', basic: true, premium: true, monthly: true, enterprise: true },
                  { feature: '竞争对手分析', basic: '简要', premium: '深度', monthly: '深度', enterprise: '深度' },
                  { feature: '内容优化建议', basic: false, premium: true, monthly: true, enterprise: true },
                  { feature: '持续监控', basic: false, premium: false, monthly: true, enterprise: true },
                  { feature: '专属客户经理', basic: false, premium: false, monthly: true, enterprise: true },
                  { feature: '电话支持', basic: false, premium: true, monthly: true, enterprise: true },
                  { feature: '定制开发', basic: false, premium: false, monthly: false, enterprise: true }
                ].map((row, index) => (
                  <tr key={index} className="border-t border-gray-100">
                    <td className="p-4 font-medium">{row.feature}</td>
                    <td className="p-4 text-center">
                      {typeof row.basic === 'boolean' ? (
                        row.basic ? <CheckCircle className="w-5 h-5 text-green-500 mx-auto" /> : <Minus className="w-5 h-5 text-gray-300 mx-auto" />
                      ) : (
                        <span className="text-sm text-gray-600">{row.basic}</span>
                      )}
                    </td>
                    <td className="p-4 text-center bg-primary-50">
                      {typeof row.premium === 'boolean' ? (
                        row.premium ? <CheckCircle className="w-5 h-5 text-green-500 mx-auto" /> : <Minus className="w-5 h-5 text-gray-300 mx-auto" />
                      ) : (
                        <span className="text-sm text-gray-600">{row.premium}</span>
                      )}
                    </td>
                    <td className="p-4 text-center">
                      {typeof row.monthly === 'boolean' ? (
                        row.monthly ? <CheckCircle className="w-5 h-5 text-green-500 mx-auto" /> : <Minus className="w-5 h-5 text-gray-300 mx-auto" />
                      ) : (
                        <span className="text-sm text-gray-600">{row.monthly}</span>
                      )}
                    </td>
                    <td className="p-4 text-center">
                      {typeof row.enterprise === 'boolean' ? (
                        row.enterprise ? <CheckCircle className="w-5 h-5 text-green-500 mx-auto" /> : <Minus className="w-5 h-5 text-gray-300 mx-auto" />
                      ) : (
                        <span className="text-sm text-gray-600">{row.enterprise}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* Contact CTA */}
      <section className="section-padding bg-primary-600 text-white">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              还有疑问？联系我们的专家
            </h2>
            <p className="text-xl mb-8 text-primary-100">
              我们的SEO专家团队随时为您提供个性化的方案建议和专业咨询
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div className="flex items-center justify-center space-x-3">
                <Phone className="w-6 h-6" />
                <div>
                  <div className="font-semibold">电话咨询</div>
                  <div className="text-primary-200">400-123-4567</div>
                </div>
              </div>
              <div className="flex items-center justify-center space-x-3">
                <Mail className="w-6 h-6" />
                <div>
                  <div className="font-semibold">邮件咨询</div>
                  <div className="text-primary-200">sales@aisp.com</div>
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary">
                免费SEO检测
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary-600">
                预约专家咨询
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}