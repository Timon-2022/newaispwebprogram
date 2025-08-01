import { notFound } from "next/navigation";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getCaseBySlug, cases } from "@/data/cases";
import { 
  Building, 
  Clock, 
  TrendingUp, 
  Quote, 
  CheckCircle, 
  ArrowRight,
  BarChart,
  Target,
  Users
} from "lucide-react";
import Link from "next/link";

interface CasePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return cases.map((caseStudy) => ({
    slug: caseStudy.slug,
  }));
}

export async function generateMetadata({ params }: CasePageProps) {
  const { slug } = await params;
  const caseStudy = getCaseBySlug(slug);
  
  if (!caseStudy) {
    return {
      title: "案例未找到 - AISP",
    };
  }

  return {
    title: `${caseStudy.title} - AISP 成功案例`,
    description: caseStudy.challenge.slice(0, 160),
    keywords: [caseStudy.client.name, caseStudy.client.industry, "SEO案例", "AI搜索优化"],
  };
}

export default async function CasePage({ params }: CasePageProps) {
  const { slug } = await params;
  const caseStudy = getCaseBySlug(slug);

  if (!caseStudy) {
    notFound();
  }

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-r from-primary-50 to-secondary-50">
        <Container>
          <div className="max-w-4xl mx-auto">
            {/* Client Info */}
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-16 h-16 bg-white rounded-lg shadow-sm flex items-center justify-center">
                <Building className="w-8 h-8 text-gray-600" />
              </div>
              <div>
                <h2 className="text-xl font-semibold">{caseStudy.client.name}</h2>
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <span>{caseStudy.client.industry}</span>
                  <span>•</span>
                  <span>{caseStudy.client.size}</span>
                  <span>•</span>
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{caseStudy.duration}</span>
                  </div>
                </div>
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
              {caseStudy.title}
            </h1>

            {/* Key Results */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {caseStudy.results.map((result) => (
                <div key={result.metric} className="bg-white rounded-lg p-4 text-center shadow-sm">
                  <div className="text-2xl font-bold text-primary-600 mb-1">
                    {result.improvement}
                  </div>
                  <div className="text-sm text-gray-600">{result.metric}</div>
                </div>
              ))}
            </div>

            {/* Technologies */}
            <div className="flex flex-wrap gap-2">
              {caseStudy.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-primary-100 text-primary-700 text-sm rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Case Details */}
      <section className="section-padding">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Challenge */}
              <div>
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                    <Target className="w-5 h-5 text-red-600" />
                  </div>
                  <h2 className="text-2xl font-bold">面临挑战</h2>
                </div>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {caseStudy.challenge}
                </p>
              </div>

              {/* Solution */}
              <div>
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-blue-600" />
                  </div>
                  <h2 className="text-2xl font-bold">解决方案</h2>
                </div>
                <p className="text-gray-600 leading-relaxed text-lg mb-6">
                  {caseStudy.solution}
                </p>
              </div>

              {/* Implementation */}
              <div>
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <BarChart className="w-5 h-5 text-green-600" />
                  </div>
                  <h2 className="text-2xl font-bold">实施过程</h2>
                </div>
                <div className="space-y-4">
                  {caseStudy.implementation.map((step, index) => (
                    <div key={step} className="flex items-start space-x-4">
                      <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-primary-600 font-bold text-sm">{index + 1}</span>
                      </div>
                      <p className="text-gray-600 leading-relaxed">{step}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Results Detail */}
              <div>
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-purple-600" />
                  </div>
                  <h2 className="text-2xl font-bold">详细成果</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {caseStudy.results.map((result) => (
                    <Card key={result.metric}>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-lg">{result.metric}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-gray-600">优化前</span>
                          <span className="font-medium">{result.before}</span>
                        </div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm text-gray-600">优化后</span>
                          <span className="font-medium">{result.after}</span>
                        </div>
                        <div className="text-center">
                          <span className="text-2xl font-bold text-primary-600">
                            {result.improvement}
                          </span>
                          <span className="text-sm text-gray-600 ml-1">提升</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Testimonial */}
              <div className="bg-gray-50 rounded-xl p-8">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <Quote className="w-5 h-5 text-yellow-600" />
                  </div>
                  <h2 className="text-2xl font-bold">客户评价</h2>
                </div>
                <blockquote className="text-lg text-gray-700 italic mb-6 leading-relaxed">
                  &ldquo;{caseStudy.testimonial.quote}&rdquo;
                </blockquote>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <div className="font-semibold">{caseStudy.testimonial.author}</div>
                    <div className="text-sm text-gray-600">{caseStudy.testimonial.position}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              {/* Project Info */}
              <Card className="mb-8 sticky top-24">
                <CardHeader>
                  <CardTitle>项目信息</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">客户</h4>
                    <p className="text-sm text-gray-600">{caseStudy.client.name}</p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">行业</h4>
                    <p className="text-sm text-gray-600">{caseStudy.client.industry}</p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">企业规模</h4>
                    <p className="text-sm text-gray-600">{caseStudy.client.size}</p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">项目周期</h4>
                    <p className="text-sm text-gray-600">{caseStudy.duration}</p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">使用技术</h4>
                    <div className="flex flex-wrap gap-1">
                      {caseStudy.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t">
                    <Button className="w-full mb-3">
                      获取类似方案
                    </Button>
                    <Button variant="outline" className="w-full">
                      免费咨询
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Related Cases */}
              <Card>
                <CardHeader>
                  <CardTitle>相关案例</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {cases
                      .filter(c => c.id !== caseStudy.id && c.client.industry === caseStudy.client.industry)
                      .slice(0, 3)
                      .map((relatedCase) => (
                        <Link
                          key={relatedCase.id}
                          href={`/cases/${relatedCase.slug}`}
                          className="block p-3 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <h4 className="font-medium text-sm mb-1">{relatedCase.client.name}</h4>
                              <p className="text-xs text-gray-600 line-clamp-2">
                                {relatedCase.title}
                              </p>
                            </div>
                            <ArrowRight className="w-4 h-4 text-gray-400 ml-2" />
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
              想要获得类似的成功效果？
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              让我们的AI搜索优化专家为您制定专属的解决方案，
              实现与{caseStudy.client.name}同样出色的效果。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg">
                免费咨询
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