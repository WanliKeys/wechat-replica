
import React from 'react';
import { Icons } from '../constants';

interface WeChatPayPageProps {
  onBack: () => void;
}

const WeChatPayPage: React.FC<WeChatPayPageProps> = ({ onBack }) => {
  return (
    <div className="fixed inset-0 bg-[#EDEDED] z-[120] flex flex-col">
      {/* Header */}
      <div className="h-[calc(44px+env(safe-area-inset-top))] pt-[env(safe-area-inset-top)] bg-[#EDEDED] flex items-center px-4 relative flex-shrink-0 border-b border-[#E5E5E5]">
         <button onClick={onBack} className="-ml-3 p-3 active:opacity-60 text-[#191919]">
            <Icons.Back />
         </button>
         <div className="absolute left-1/2 transform -translate-x-1/2 font-medium text-[17px] text-[#191919]">
            微信支付
         </div>
         <div className="ml-auto flex items-center space-x-4 text-[#191919]">
            <button className="active:opacity-60">
                <Icons.Search />
            </button>
            <button className="active:opacity-60">
                <Icons.Settings />
            </button>
         </div>
      </div>

      {/* Chat Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar p-3">
         {/* Previous Message Fragment (Simulated top part) */}
         <div className="bg-white rounded-[4px] p-4 mb-3 shadow-sm text-[14px]">
             <div className="flex mb-2">
                 <span className="text-[#7F7F7F] w-20 shrink-0">扣费规则</span>
                 <span className="text-[#191919] flex-1 leading-relaxed">
                     根据缴费单位出账金额，自动扣费（缴费单位完成扣费后需进行销账处理，预计1-2个工作日入账）
                 </span>
             </div>
             <div className="flex mb-4">
                 <span className="text-[#7F7F7F] w-20 shrink-0">备注</span>
                 <span className="text-[#191919] flex-1 leading-relaxed">
                     如果对扣费有疑问，请联系商家确认
                 </span>
             </div>
             <div className="border-t border-[#E5E5E5] pt-3 pb-1">
                 <div className="flex items-center justify-between py-1 active:bg-gray-50 cursor-pointer">
                     <span className="text-[#191919]">管理扣费项目</span>
                     <Icons.ChevronRight />
                 </div>
                 <div className="flex items-center justify-between py-1 mt-1 active:bg-gray-50 cursor-pointer">
                     <span className="text-[#191919]">对订单有疑惑</span>
                     <Icons.ChevronRight />
                 </div>
             </div>
         </div>

         {/* Timestamp */}
         <div className="flex justify-center mb-3">
             <span className="text-[#B2B2B2] text-[12px]">下午 12:36</span>
         </div>

         {/* Proof Message Card */}
         <div className="bg-white rounded-[4px] p-5 shadow-sm">
             <h2 className="text-[17px] text-[#191919] font-medium mb-2">
                 交易明细证明发送成功
             </h2>
             <p className="text-[14px] text-[#7F7F7F] mb-6">
                 你申请的交易明细证明已发送，请在电脑上下载
             </p>

             <div className="space-y-2 text-[14px] mb-6">
                 <div className="flex">
                     <span className="text-[#7F7F7F] w-20 shrink-0">申请时间</span>
                     <span className="text-[#191919]">2025年12月2日 12:36:28</span>
                 </div>
                 <div className="flex">
                     <span className="text-[#7F7F7F] w-20 shrink-0">申请内容</span>
                     <span className="text-[#191919] flex-1">
                         微信支付交易明细证明 (20241201-20251201)
                     </span>
                 </div>
                 <div className="flex">
                     <span className="text-[#7F7F7F] w-20 shrink-0">收件邮箱</span>
                     <span className="text-[#191919]">250180875@qq.com</span>
                 </div>
                 <div className="flex">
                     <span className="text-[#7F7F7F] w-20 shrink-0">解压密码</span>
                     <span className="text-[#191919] font-medium">124689</span>
                 </div>
                 <div className="flex">
                     <span className="text-[#7F7F7F] w-20 shrink-0">备注</span>
                     <span className="text-[#191919] flex-1 leading-relaxed">
                         出于安全考虑，下载后请输入解压密码以获取交易明细证明
                     </span>
                 </div>
             </div>

             <div className="border-t border-[#E5E5E5] pt-3">
                 <div className="flex items-center justify-between cursor-pointer active:opacity-60">
                     <span className="text-[#191919] text-[14px]">重新申请</span>
                     <Icons.ChevronRight />
                 </div>
             </div>
         </div>
      </div>

      {/* Bottom Menu */}
      <div className="h-[calc(50px+env(safe-area-inset-bottom))] bg-[#F7F7F7] border-t border-[#E5E5E5] flex items-center px-2 pb-[env(safe-area-inset-bottom)]">
          <div className="p-2">
              {/* Keyboard Icon */}
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#7F7F7F" strokeWidth="1.5">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M7 10h.01" strokeLinecap="round" strokeWidth="2.5"/>
                  <path d="M10 10h.01" strokeLinecap="round" strokeWidth="2.5"/>
                  <path d="M13 10h.01" strokeLinecap="round" strokeWidth="2.5"/>
                  <path d="M16 10h.01" strokeLinecap="round" strokeWidth="2.5"/>
                  <path d="M7 14h.01" strokeLinecap="round" strokeWidth="2.5"/>
                  <path d="M10 14h.01" strokeLinecap="round" strokeWidth="2.5"/>
                  <path d="M13 14h.01" strokeLinecap="round" strokeWidth="2.5"/>
                  <path d="M16 14h.01" strokeLinecap="round" strokeWidth="2.5"/>
              </svg>
          </div>
          
          <div className="flex-1 flex justify-around h-full items-center text-[14px] text-[#191919] font-medium pl-2">
              <div className="flex-1 h-full flex items-center justify-center border-r border-[#E5E5E5] active:bg-[#EDEDED] cursor-pointer">
                  我的账单
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="#191919" className="ml-1 opacity-50"><path d="M4 8h16M4 16h16" stroke="currentColor" strokeWidth="2"/></svg>
              </div>
              <div className="flex-1 h-full flex items-center justify-center border-r border-[#E5E5E5] active:bg-[#EDEDED] cursor-pointer">
                  支付服务
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="#191919" className="ml-1 opacity-50"><path d="M4 8h16M4 16h16" stroke="currentColor" strokeWidth="2"/></svg>
              </div>
              <div className="flex-1 h-full flex items-center justify-center active:bg-[#EDEDED] cursor-pointer">
                  摇优惠
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="#191919" className="ml-1 opacity-50"><path d="M4 8h16M4 16h16" stroke="currentColor" strokeWidth="2"/></svg>
              </div>
          </div>
      </div>
    </div>
  );
};

export default WeChatPayPage;
