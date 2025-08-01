import { LoadingSpinner } from '@/components/ui/loading-states';

export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <LoadingSpinner size="lg" className="mx-auto mb-4" />
        <h2 className="text-lg font-medium text-gray-900 mb-2">
          正在加载页面
        </h2>
        <p className="text-gray-600">
          请稍候，我们正在为您准备内容...
        </p>
      </div>
    </div>
  );
}