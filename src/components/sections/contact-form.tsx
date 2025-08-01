"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ContactFormData } from "@/lib/types";
import { CheckCircle, Loader2, AlertCircle } from "lucide-react";

interface ContactFormProps {
  title?: string;
  description?: string;
  selectedPlan?: string;
}

export function ContactForm({ 
  title = "发送消息", 
  description = "填写下面的表单，我们会在24小时内回复您",
  selectedPlan 
}: ContactFormProps) {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    company: '',
    message: '',
    serviceInterest: selectedPlan ? [selectedPlan] : []
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<Partial<ContactFormData>>({});

  const serviceOptions = [
    { value: 'basic', label: '基础报告 (¥399)' },
    { value: 'premium', label: '完整报告 (¥7,999)' },
    { value: 'monthly', label: '月度服务 (¥12,999)' },
    { value: 'enterprise', label: '企业定制' },
    { value: 'consultation', label: '免费咨询' },
    { value: 'other', label: '其他需求' }
  ];

  const validateForm = (): boolean => {
    const newErrors: Partial<ContactFormData> = {};

    if (!formData.name.trim()) {
      newErrors.name = '请输入您的姓名';
    }

    if (!formData.email.trim()) {
      newErrors.email = '请输入邮箱地址';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = '请输入有效的邮箱地址';
    }

    if (!formData.message.trim()) {
      newErrors.message = '请描述您的需求';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // 模拟API调用
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // 这里应该是实际的API调用
      console.log('Form submitted:', formData);
      
      setSubmitStatus('success');
      
      // 重置表单
      setFormData({
        name: '',
        email: '',
        company: '',
        message: '',
        serviceInterest: []
      });
    } catch (error) {
      console.error('Submit error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: keyof ContactFormData, value: string | string[]) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // 清除对应字段的错误
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: undefined
      }));
    }
  };

  const handleServiceChange = (value: string) => {
    const currentServices = formData.serviceInterest;
    const newServices = currentServices.includes(value)
      ? currentServices.filter(s => s !== value)
      : [...currentServices, value];
    
    handleInputChange('serviceInterest', newServices);
  };

  if (submitStatus === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Card>
          <CardContent className="p-12 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <CheckCircle className="w-8 h-8 text-green-600" />
            </motion.div>
            <h3 className="text-2xl font-bold mb-4">消息发送成功！</h3>
            <p className="text-gray-600 mb-6">
              感谢您的咨询，我们已收到您的消息。我们的专家团队会在24小时内与您联系，
              为您提供专业的SEO解决方案建议。
            </p>
            <div className="space-y-3">
              <p className="text-sm text-gray-500">
                您也可以通过以下方式联系我们：
              </p>
              <div className="flex justify-center space-x-6 text-sm">
                <span>电话：400-123-4567</span>
                <span>邮箱：contact@aisp.com</span>
              </div>
            </div>
            <Button 
              onClick={() => setSubmitStatus('idle')}
              variant="outline"
              className="mt-6"
            >
              发送新消息
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">{title}</CardTitle>
        <p className="text-gray-600">{description}</p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name and Company */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-2">
                姓名 <span className="text-red-500">*</span>
              </label>
              <Input 
                id="name"
                placeholder="请输入您的姓名"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className={errors.name ? 'border-red-500' : ''}
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name}</p>
              )}
            </div>
            <div>
              <label htmlFor="company" className="block text-sm font-medium mb-2">公司名称</label>
              <Input 
                id="company"
                placeholder="请输入公司名称"
                value={formData.company}
                onChange={(e) => handleInputChange('company', e.target.value)}
              />
            </div>
          </div>
          
          {/* Email and Phone */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                邮箱 <span className="text-red-500">*</span>
              </label>
              <Input 
                id="email"
                type="email" 
                placeholder="请输入邮箱地址"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className={errors.email ? 'border-red-500' : ''}
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium mb-2">联系电话</label>
              <Input id="phone" placeholder="请输入联系电话" />
            </div>
          </div>

          {/* Service Interest */}
          <div>
            <label className="block text-sm font-medium mb-3">感兴趣的服务</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {serviceOptions.map((option) => (
                <label
                  key={option.value}
                  className="flex items-center space-x-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={formData.serviceInterest.includes(option.value)}
                    onChange={() => handleServiceChange(option.value)}
                    className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                  />
                  <span className="text-sm">{option.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Message */}
          <div>
            <label htmlFor="message" className="block text-sm font-medium mb-2">
              详细需求 <span className="text-red-500">*</span>
            </label>
            <Textarea 
              id="message"
              placeholder="请详细描述您的需求，包括：&#10;• 网站地址&#10;• 目标关键词&#10;• 预期效果&#10;• 预算范围&#10;• 项目时间要求"
              rows={6}
              value={formData.message}
              onChange={(e) => handleInputChange('message', e.target.value)}
              className={errors.message ? 'border-red-500' : ''}
            />
            {errors.message && (
              <p className="text-red-500 text-sm mt-1">{errors.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <Button 
            type="submit" 
            className="w-full" 
            size="lg"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                发送中...
              </>
            ) : (
              '发送消息'
            )}
          </Button>

          {/* Error Message */}
          {submitStatus === 'error' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center space-x-2 text-red-600 bg-red-50 p-3 rounded-lg"
            >
              <AlertCircle className="w-5 h-5" />
              <span className="text-sm">发送失败，请稍后重试或直接联系我们</span>
            </motion.div>
          )}

          {/* Privacy Notice */}
          <p className="text-sm text-gray-500 text-center">
            提交表单即表示您同意我们的
            <a href="/privacy" className="text-primary-600 hover:underline">隐私政策</a>
            和
            <a href="/terms" className="text-primary-600 hover:underline">服务条款</a>
          </p>
        </form>
      </CardContent>
    </Card>
  );
}