import React, { useState } from 'react';
import { User, Bell, Shield, Monitor } from 'lucide-react';

const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState('general');

  const tabs = [
    { id: 'general', label: 'Chung', icon: Monitor },
    { id: 'profile', label: 'Hồ sơ', icon: User },
    { id: 'notifications', label: 'Thông báo', icon: Bell },
    { id: 'security', label: 'Bảo mật', icon: Shield },
  ];

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Cài Đặt</h1>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <div className="w-full md:w-64 space-y-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                data-ai-id={`tab_${tab.id}`}
                data-ai-label={`Settings Tab: ${tab.label}`}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Icon size={18} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-200 p-8 min-h-[400px]">
          {activeTab === 'general' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <h2 className="text-xl font-semibold text-gray-900 pb-4 border-b">Tùy chọn chung</h2>
              
              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="font-medium text-gray-900">Chế độ tối (Dark Mode)</p>
                  <p className="text-sm text-gray-500">Chuyển đổi giữa giao diện sáng và tối</p>
                </div>
                <div 
                   className="w-12 h-6 bg-gray-200 rounded-full relative cursor-pointer"
                   data-ai-id="toggle_dark_mode"
                   data-ai-label="Toggle Dark Mode"
                >
                    <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                </div>
              </div>

               <div className="flex items-center justify-between py-2">
                <div>
                  <p className="font-medium text-gray-900">Chế độ thu gọn</p>
                  <p className="text-sm text-gray-500">Hiển thị nhiều nội dung hơn trên màn hình</p>
                </div>
                 <div 
                   className="w-12 h-6 bg-indigo-600 rounded-full relative cursor-pointer"
                   data-ai-id="toggle_compact_mode"
                   data-ai-label="Toggle Compact View"
                >
                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                </div>
              </div>
            </div>
          )}
          
           {activeTab === 'profile' && (
             <div className="text-center text-gray-500 py-20">Nội dung cài đặt hồ sơ...</div>
           )}
           {activeTab === 'notifications' && (
             <div className="text-center text-gray-500 py-20">Nội dung cài đặt thông báo...</div>
           )}
           {activeTab === 'security' && (
             <div className="text-center text-gray-500 py-20">Nội dung cài đặt bảo mật...</div>
           )}
        </div>
      </div>
    </div>
  );
};

export default Settings;