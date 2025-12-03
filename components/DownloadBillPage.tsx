import React from 'react';
import { Icons } from '../constants';

interface DownloadBillPageProps {
  onBack: () => void;
  onProofClick?: () => void;
}

// Custom Icons for this page
const PageIcons = {
  Close: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 6L6 18" stroke="#191919" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M6 6L18 18" stroke="#191919" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  ProofMaterial: () => (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
       {/* Green Badge Icon */}
       <path d="M20 36C28.8366 36 36 28.8366 36 20C36 11.1634 28.8366 4 20 4C11.1634 4 4 11.1634 4 20C4 28.8366 11.1634 36 20 36Z" stroke="none"/>
       {/* Circle Outline */}
       <circle cx="20" cy="20" r="11" stroke="#07C160" strokeWidth="2"/>
       {/* Star inside */}
       <path d="M20 13L21.8 17.5H26.5L22.7 20.3L24.1 25L20 22.2L15.9 25L17.3 20.3L13.5 17.5H18.2L20 13Z" fill="#07C160"/>
    </svg>
  ),
  PersonalCheck: () => (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
       {/* Document Icon */}
       <path d="M11 8H23L29 14V32H11V8Z" stroke="#07C160" strokeWidth="2" strokeLinejoin="round"/>
       <path d="M23 8V14H29" stroke="#07C160" strokeWidth="2" strokeLinejoin="round"/>
       {/* Lines inside to look like Excel/List */}
       <path d="M15 18H25" stroke="#07C160" strokeWidth="1.5" strokeLinecap="round"/>
       <path d="M15 22H25" stroke="#07C160" strokeWidth="1.5" strokeLinecap="round"/>
       <path d="M15 26H21" stroke="#07C160" strokeWidth="1.5" strokeLinecap="round"/>
       {/* Checkmarkish detail */}
       <path d="M9 10H13V14H9V10Z" fill="#07C160"/>
       <path d="M10.5 11L11.5 12.5L13.5 9.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
};

const DownloadBillPage: React.FC<DownloadBillPageProps> = ({ onBack, onProofClick }) => {
  return (
    <div className="fixed inset-0 bg-white z-[160] flex flex-col">
      {/* Header */}
      <div className="h-[calc(44px+env(safe-area-inset-top))] pt-[env(safe-area-inset-top)] flex items-center px-4 relative flex-shrink-0">
         <button onClick={onBack} className="-ml-3 p-3 active:opacity-60">
            <PageIcons.Close />
         </button>
         
         <div className="ml-auto text-[#191919] text-[16px] font-medium active:opacity-60 cursor-pointer">
            下载记录
         </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-6 pt-6">
          <h1 className="text-[22px] font-medium text-[#191919] text-center mb-6">
            下载账单
          </h1>
          
          <p className="text-[14px] text-[#7F7F7F] text-center leading-relaxed mb-12 px-2">
            可根据账单用途下载当前微信支付实名的所有交易（包括已删除的交易）。
          </p>

          {/* Options List */}
          <div className="space-y-0">
              {/* Option 1 */}
              <div 
                className="flex py-6 border-b-[0.5px] border-[#E5E5E5] active:bg-gray-50 -mx-6 px-6 cursor-pointer"
                onClick={onProofClick}
              >
                  <div className="mr-4 shrink-0 mt-1">
                      <PageIcons.ProofMaterial />
                  </div>
                  <div className="flex-1 pr-2">
                      <h3 className="text-[17px] font-medium text-[#191919] mb-1">用作证明材料</h3>
                      <p className="text-[13px] text-[#7F7F7F] leading-snug">
                          交易明细证明（PDF格式），包含当前微信支付实名的所有交易并加盖公章
                      </p>
                  </div>
                  <div className="flex items-center justify-center">
                      <Icons.ChevronRight />
                  </div>
              </div>

              {/* Option 2 */}
              <div className="flex py-6 border-b-[0.5px] border-[#E5E5E5] active:bg-gray-50 -mx-6 px-6 cursor-pointer">
                  <div className="mr-4 shrink-0 mt-1">
                      <PageIcons.PersonalCheck />
                  </div>
                  <div className="flex-1 pr-2">
                      <h3 className="text-[17px] font-medium text-[#191919] mb-1">用于个人对账</h3>
                      <p className="text-[13px] text-[#7F7F7F] leading-snug">
                          账单流水文件（Excel格式），方便下载后按个人需求统计账单或对账
                      </p>
                  </div>
                  <div className="flex items-center justify-center">
                      <Icons.ChevronRight />
                  </div>
              </div>
          </div>
      </div>

      {/* Footer */}
      <div className="pb-[calc(30px+env(safe-area-inset-bottom))] px-6 text-center">
         <p className="text-[12px] text-[#7F7F7F] leading-relaxed">
             若你注销过微信支付，则无法查看注销前的账单。如需查看，可<span className="text-[#576B95] active:opacity-60 cursor-pointer">下载注销微信支付前的账单</span>
         </p>
      </div>
    </div>
  );
};

export default DownloadBillPage;