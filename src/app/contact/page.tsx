import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ContactForm } from "@/components/sections/contact-form";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  MessageCircle, 
  Calendar,
  Download,
  Users,
  Award,
  Shield,
  Headphones
} from "lucide-react";

export const metadata = {
  title: "联系我们 - AISP AI搜索优化专家",
  description: "联系AISP获取专业的AI搜索优化服务咨询，我们的专家团队随时为您提供个性化的SEO解决方案。",
};

export default function ContactPage() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-r from-gray-50 to-blue-50">
        <Container>
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
              联系我们
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              准备开始您的SEO优化之旅？我们的专家团队随时为您提供专业咨询和个性化解决方案。
            </p>
          </div>
        </Container>
      </section>

      {/* Contact Form and Info */}
      <section className="section-padding">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <ContactForm />
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-6">联系方式</h2>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">电话咨询</h3>
                      <p className="text-gray-600">400-123-4567</p>
                      <p className="text-sm text-gray-500">工作日 9:00-18:00</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">邮件联系</h3>
                      <p className="text-gray-600">contact@aisp.com</p>
                      <p className="text-sm text-gray-500">24小时内回复</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">办公地址</h3>
                      <p className="text-gray-600">北京市朝阳区科技园区创新大厦</p>
                      <p className="text-sm text-gray-500">欢迎预约实地拜访</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">工作时间</h3>
                      <p className="text-gray-600">周一至周五 9:00-18:00</p>
                      <p className="text-sm text-gray-500">周末及节假日休息</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <Card className="bg-primary-50">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-4">快速开始</h3>
                  <div className="space-y-3">
                    <Button className="w-full" variant="outline">
                      <Download className="w-4 h-4 mr-2" />
                      免费SEO检测
                    </Button>
                    <Button className="w-full" variant="outline">
                      <Calendar className="w-4 h-4 mr-2" />
                      预约专家咨询
                    </Button>
                    <Button className="w-full" variant="outline">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      在线客服
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Service Guarantees */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">服务保障</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Shield className="w-5 h-5 text-green-600" />
                    <span className="text-sm">7天无理由退款</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Award className="w-5 h-5 text-blue-600" />
                    <span className="text-sm">专业团队服务</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Users className="w-5 h-5 text-purple-600" />
                    <span className="text-sm">一对一客户经理</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Headphones className="w-5 h-5 text-orange-600" />
                    <span className="text-sm">24小时技术支持</span>
                  </div>
                </CardContent>
              </Card>
            </div>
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

          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                question: "如何开始SEO服务？",
                answer: "您可以通过填写联系表单、拨打电话或发送邮件联系我们。我们会安排专业顾问与您沟通，了解您的需求并推荐合适的服务方案。"
              },
              {
                question: "服务周期是多长？",
                answer: "基础报告7天内交付，完整报告3-5个工作日交付。月度服务和企业定制方案的周期根据具体需求确定。"
              },
              {
                question: "是否提供免费咨询？",
                answer: "是的，我们提供免费的初步SEO咨询和网站分析。您可以通过多种方式联系我们获取免费咨询服务。"
              },
              {
                question: "如何保证服务质量？",
                answer: "我们提供7天无理由退款保证，专业的SEO团队服务，以及完善的售后支持体系，确保服务质量。"
              },
              {
                question: "支持哪些付款方式？",
                answer: "我们支持支付宝、微信支付、银行转账、对公转账等多种付款方式，企业客户还可申请月结付款。"
              },
              {
                question: "服务覆盖哪些地区？",
                answer: "我们的服务覆盖全国各地，可以提供远程服务。对于企业定制客户，我们也可以提供现场服务。"
              }
            ].map((faq, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{faq.question}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Map Section */}
      <section className="section-padding">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              我们的位置
            </h2>
            <p className="text-xl text-gray-600">
              欢迎到访我们的办公室进行面对面交流
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Map Placeholder */}
            <div className="lg:col-span-2">
              <div className="w-full h-96 bg-gray-200 rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">地图位置</p>
                  <p className="text-sm text-gray-400">北京市朝阳区科技园区创新大厦</p>
                </div>
              </div>
            </div>

            {/* Office Info */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">办公地址</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">总部</h4>
                    <p className="text-sm text-gray-600">
                      北京市朝阳区科技园区创新大厦<br />
                      邮编：100000
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">交通指南</h4>
                    <p className="text-sm text-gray-600">
                      地铁：10号线科技园站A出口<br />
                      公交：科技园区站<br />
                      停车：大厦地下停车场
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">访问须知</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center space-x-2 text-sm">
                    <Clock className="w-4 h-4 text-primary-600" />
                    <span>请提前预约访问时间</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <Phone className="w-4 h-4 text-primary-600" />
                    <span>到达后请联系前台</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <Users className="w-4 h-4 text-primary-600" />
                    <span>会议室可容纳10人</span>
                  </div>
                </CardContent>
              </Card>
            </div>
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
              立即联系我们，获取专业的SEO分析报告和个性化优化方案，
              让您的网站在搜索引擎中脱颖而出。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary">
                <Phone className="w-5 h-5 mr-2" />
                立即致电
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary-600">
                <Mail className="w-5 h-5 mr-2" />
                发送邮件
              </Button>
            </div>
            <p className="text-sm text-primary-200 mt-6">
              我们承诺在收到您的咨询后24小时内回复
            </p>
          </div>
        </Container>
      </section>
    </div>
  );
}