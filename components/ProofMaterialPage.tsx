import React, { useState, useEffect, useRef } from 'react';
import { Icons } from '../constants';

interface ProofMaterialPageProps {
  onBack: () => void;
  onSuccess?: (email: string) => void;
}

const ProofMaterialPage: React.FC<ProofMaterialPageProps> = ({ onBack, onSuccess }) => {
  const [selectedRange, setSelectedRange] = useState<'1m' | '3m' | 'custom'>('1m');
  const [showReceptionSheet, setShowReceptionSheet] = useState(false);
  const [receptionMethod, setReceptionMethod] = useState<'wechat' | 'email' | null>(null);
  const [tempMethod, setTempMethod] = useState<'wechat' | 'email'>('wechat');
  
  // Email state
  const [email, setEmail] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Custom Date Picker State
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [dateRange, setDateRange] = useState<{start: Date | null, end: Date | null}>({ start: null, end: null });
  const [pickerTab, setPickerTab] = useState<'start' | 'end'>('start');
  
  // Confirmation Dialog State
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  
  // Picker scroll values (Year, Month, Day)
  const [pickerValue, setPickerValue] = useState<{year: number, month: number, day: number}>({
    year: 2025,
    month: 12,
    day: 1
  });

  const EMAIL_DOMAINS = ['@qq.com', '@163.com', '@126.com', '@sohu.com', '@sina.com'];
  const YEARS = Array.from({length: 20}, (_, i) => 2015 + i); // 2015-2034
  const MONTHS = Array.from({length: 12}, (_, i) => i + 1);
  const getDaysInMonth = (y: number, m: number) => new Date(y, m, 0).getDate();

  // Initialize defaults
  useEffect(() => {
    const today = new Date();
    setPickerValue({
      year: today.getFullYear(),
      month: today.getMonth() + 1,
      day: today.getDate()
    });
  }, []);

  // Sync picker when switching tabs or opening
  useEffect(() => {
    if (showDatePicker) {
      const targetDate = pickerTab === 'start' ? dateRange.start : dateRange.end;
      if (targetDate) {
        setPickerValue({
          year: targetDate.getFullYear(),
          month: targetDate.getMonth() + 1,
          day: targetDate.getDate()
        });
      }
    }
  }, [pickerTab, showDatePicker, dateRange]);

  const updateDateFromPicker = () => {
    const newDate = new Date(pickerValue.year, pickerValue.month - 1, pickerValue.day);
    setDateRange(prev => ({
      ...prev,
      [pickerTab]: newDate
    }));
  };

  // Auto-save selection when values change in picker (optional, but mimics real-time feedback visually)
  useEffect(() => {
    if (showDatePicker) {
       updateDateFromPicker();
    }
  }, [pickerValue]);

  const CloseIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 6L6 18" stroke="#191919" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M6 6L18 18" stroke="#191919" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );

  const CheckIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
       <path d="M5 12L10 17L19 8" stroke="#07C160" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );

  const openReceptionSheet = () => {
    setTempMethod(receptionMethod || 'wechat');
    setShowReceptionSheet(true);
  };

  const handleConfirmReception = () => {
    setReceptionMethod(tempMethod);
    setShowReceptionSheet(false);
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setEmail(val);
    if (val && !val.includes('@')) {
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  };

  const selectEmailSuggestion = (domain: string) => {
    setEmail(email + domain);
    setShowSuggestions(false);
  };

  const formatDate = (date: Date | null) => {
    if (!date) return '';
    return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
  };

  const formatRangeDisplay = () => {
    if (selectedRange === 'custom') {
      if (dateRange.start && dateRange.end) {
        return `${formatDate(dateRange.start)}至${formatDate(dateRange.end)}`;
      }
      return '';
    }
    return '2025年11月2日至12月2日'; // Static default for non-custom
  };

  const handleNext = () => {
    if (receptionMethod === 'email' && email) {
      setShowConfirmDialog(true);
    } else if (receptionMethod === 'wechat') {
      // Logic for WeChat method
      alert('WeChat method selected');
    }
  };

  const isNextEnabled = receptionMethod === 'wechat' || (receptionMethod === 'email' && email.length > 0);

  return (
    <div className="fixed inset-0 bg-white z-[170] flex flex-col">
      {/* Navbar with Close Button only */}
      <div className="h-[calc(44px+env(safe-area-inset-top))] pt-[env(safe-area-inset-top)] flex items-center px-4 relative flex-shrink-0">
         <button onClick={onBack} className="-ml-3 p-3 active:opacity-60 text-[#191919]">
            <CloseIcon />
         </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-6 pt-2">
         {/* Title Section */}
         <div className="text-center mb-10">
            <h1 className="text-[22px] font-medium text-[#191919] mb-2">申请交易明细证明</h1>
            <p className="text-[14px] text-[#7F7F7F]">
               最长可选择一年 <span className="text-[#576B95]">示例文件</span>
            </p>
         </div>

         {/* Form Section */}
         <div className="space-y-6">
            {/* Reception Method */}
            <div 
              className="flex items-center justify-between py-4 border-b-[0.5px] border-[#E5E5E5] active:bg-gray-50 -mx-6 px-6 cursor-pointer"
              onClick={openReceptionSheet}
            >
               <span className="text-[17px] text-[#191919] w-24 shrink-0">接收方式</span>
               <div className="flex-1 flex items-center justify-end">
                  <span className={`text-[17px] mr-2 ${receptionMethod ? 'text-[#191919]' : 'text-[#B2B2B2]'}`}>
                    {receptionMethod === 'wechat' ? '微信' : receptionMethod === 'email' ? '邮箱' : '请选择接收方式'}
                  </span>
                  <Icons.ChevronRight />
               </div>
            </div>

            {/* Email Input Row (Conditional) */}
            {receptionMethod === 'email' && (
              <div className="flex items-center py-4 border-b-[0.5px] border-[#E5E5E5] -mx-6 px-6 relative">
                 <span className="text-[17px] text-[#191919] w-24 shrink-0">邮箱</span>
                 <input 
                   type="text" 
                   value={email}
                   onChange={handleEmailChange}
                   className="flex-1 text-[17px] text-[#191919] outline-none bg-transparent placeholder-[#B2B2B2]"
                   placeholder="请输入邮箱地址"
                 />
                 
                 {/* Email Suggestions */}
                 {showSuggestions && email && (
                   <div className="absolute left-[calc(6rem+24px)] top-[calc(100%-1px)] w-[calc(100%-6rem-24px)] bg-[#F7F7F7] shadow-lg rounded-b-[4px] z-20 overflow-hidden">
                      {EMAIL_DOMAINS.map(domain => (
                        <div 
                          key={domain}
                          className="px-4 py-3 text-[16px] text-[#191919] hover:bg-[#ECECEC] cursor-pointer border-b-[0.5px] border-[#E5E5E5] last:border-0"
                          onClick={() => selectEmailSuggestion(domain)}
                        >
                           <span className="font-normal">{email}</span>
                           <span className="text-[#7F7F7F]">{domain}</span>
                        </div>
                      ))}
                   </div>
                 )}
              </div>
            )}

            {/* Bill Time Selection */}
            <div className="-mx-6 px-6 relative z-0">
               <div className="flex items-center mb-3">
                  <span className="text-[17px] text-[#191919] w-24 shrink-0">账单时间</span>
                  <div className="flex space-x-3">
                      <button 
                        onClick={() => setSelectedRange('1m')}
                        className={`px-3 py-1.5 rounded-[4px] text-[14px] ${selectedRange === '1m' ? 'bg-[#E0F9EB] text-[#07C160]' : 'bg-[#F7F7F7] text-[#191919]'}`}
                      >
                        近一月
                      </button>
                      <button 
                        onClick={() => setSelectedRange('3m')}
                        className={`px-3 py-1.5 rounded-[4px] text-[14px] ${selectedRange === '3m' ? 'bg-[#E0F9EB] text-[#07C160]' : 'bg-[#F7F7F7] text-[#191919]'}`}
                      >
                        近三月
                      </button>
                      <button 
                        onClick={() => setSelectedRange('custom')}
                        className={`px-3 py-1.5 rounded-[4px] text-[14px] ${selectedRange === 'custom' ? 'bg-[#E0F9EB] text-[#07C160]' : 'bg-[#F7F7F7] text-[#191919]'}`}
                      >
                        自定义时间
                      </button>
                  </div>
               </div>
               
               {/* Date Range Display or Custom Selector */}
               {selectedRange === 'custom' ? (
                  <div 
                    className="flex items-center justify-between py-4 border-t border-b border-[#E5E5E5] active:bg-gray-50 cursor-pointer"
                    onClick={() => setShowDatePicker(true)}
                  >
                     <span className="text-[17px] text-[#191919] w-24 shrink-0">时间范围</span>
                     <div className="flex-1 flex items-center justify-end">
                        <span className={`text-[17px] mr-2 ${dateRange.start && dateRange.end ? 'text-[#191919]' : 'text-[#B2B2B2]'}`}>
                          {dateRange.start && dateRange.end 
                            ? `${formatDate(dateRange.start)}至${formatDate(dateRange.end)}`
                            : '请选择账单时间'
                          }
                        </span>
                        <Icons.ChevronRight />
                     </div>
                  </div>
               ) : (
                  <div className="pl-24 text-[12px] text-[#7F7F7F]">
                     {formatRangeDisplay()}
                  </div>
               )}
            </div>
         </div>
      </div>

      {/* Footer Button */}
      <div className="pb-[calc(40px+env(safe-area-inset-bottom))] px-6">
         <button 
            className={`w-full h-[48px] rounded-[8px] text-[17px] font-medium flex items-center justify-center transition-colors ${
               isNextEnabled 
               ? 'bg-[#07C160] text-white active:bg-[#06ad56]' 
               : 'bg-[#F2F2F2] text-[#B2B2B2] cursor-not-allowed'
            }`}
            disabled={!isNextEnabled}
            onClick={handleNext}
         >
             下一步
         </button>
      </div>

      {/* Reception Method Bottom Sheet */}
      {showReceptionSheet && (
        <div className="fixed inset-0 z-[200] flex flex-col justify-end">
          <div 
             className="absolute inset-0 bg-black/50 transition-opacity" 
             onClick={() => setShowReceptionSheet(false)}
          />
          <div className="bg-white rounded-t-[12px] relative z-10 w-full pb-[env(safe-area-inset-bottom)]">
            <div className="flex items-center justify-center h-[56px] relative">
               <div 
                 className="absolute left-0 top-0 h-full w-[56px] flex items-center justify-center cursor-pointer active:opacity-60"
                 onClick={() => setShowReceptionSheet(false)}
               >
                 <CloseIcon />
               </div>
               <span className="text-[17px] font-medium text-[#191919]">请选择接收方式</span>
            </div>
            <div className="px-6">
               <div 
                 className="py-5 border-b-[0.5px] border-[#E5E5E5] flex items-center justify-between cursor-pointer active:bg-gray-50 -mx-6 px-6"
                 onClick={() => setTempMethod('wechat')}
               >
                  <div className="flex flex-col">
                     <span className="text-[17px] text-[#191919] mb-1 font-normal">微信</span>
                     <span className="text-[12px] text-[#7F7F7F]">文件将通过「微信支付」消息发送</span>
                  </div>
                  {tempMethod === 'wechat' && <CheckIcon />}
               </div>
               <div 
                 className="py-5 flex items-center justify-between cursor-pointer active:bg-gray-50 -mx-6 px-6"
                 onClick={() => setTempMethod('email')}
               >
                  <div className="flex flex-col">
                     <span className="text-[17px] text-[#191919] mb-1 font-normal">邮箱</span>
                     <span className="text-[12px] text-[#7F7F7F]">文件将发送到邮箱，填写解压密码后下载文件</span>
                  </div>
                  {tempMethod === 'email' && <CheckIcon />}
               </div>
            </div>
            <div className="px-6 pt-8 pb-8">
               <button 
                 className="w-full h-[48px] bg-[#07C160] text-white rounded-[8px] text-[17px] font-medium active:bg-[#06ad56] transition-colors"
                 onClick={handleConfirmReception}
               >
                 确定
               </button>
            </div>
          </div>
        </div>
      )}

      {/* Date Picker Bottom Sheet */}
      {showDatePicker && (
        <div className="fixed inset-0 z-[200] flex flex-col justify-end">
           <div 
             className="absolute inset-0 bg-black/50 transition-opacity" 
             onClick={() => setShowDatePicker(false)}
           />
           <div className="bg-white rounded-t-[12px] relative z-10 w-full pb-[env(safe-area-inset-bottom)]">
              {/* Header Title */}
              <div className="px-4 py-4">
                 <h3 className="text-[17px] font-medium text-[#191919]">自定义时间</h3>
              </div>
              
              {/* Date Toggle Tabs */}
              <div className="flex items-center space-x-4 px-4 mb-6">
                 {/* Start Date Tab */}
                 <div 
                   className={`flex-1 h-[56px] rounded-[8px] flex flex-col items-center justify-center cursor-pointer transition-colors ${
                     pickerTab === 'start' ? 'bg-[#E0F9EB]' : 'bg-[#F7F7F7]'
                   }`}
                   onClick={() => setPickerTab('start')}
                 >
                    <span className="text-[12px] text-[#7F7F7F] mb-0.5">开始日期</span>
                    <span className={`text-[16px] font-medium ${pickerTab === 'start' ? 'text-[#07C160]' : 'text-[#B2B2B2]'}`}>
                       {dateRange.start ? formatDate(dateRange.start) : '轻触选择日期'}
                    </span>
                 </div>
                 
                 <span className="text-[#7F7F7F]">至</span>
                 
                 {/* End Date Tab */}
                 <div 
                   className={`flex-1 h-[56px] rounded-[8px] flex flex-col items-center justify-center cursor-pointer transition-colors ${
                     pickerTab === 'end' ? 'bg-[#E0F9EB]' : 'bg-[#F7F7F7]'
                   }`}
                   onClick={() => setPickerTab('end')}
                 >
                    <span className="text-[12px] text-[#7F7F7F] mb-0.5">结束日期</span>
                    <span className={`text-[16px] font-medium ${pickerTab === 'end' ? 'text-[#07C160]' : 'text-[#B2B2B2]'}`}>
                       {dateRange.end ? formatDate(dateRange.end) : '轻触选择日期'}
                    </span>
                 </div>
              </div>

              {/* Scrollable Picker Implementation */}
              <div className="relative h-[200px] overflow-hidden flex text-center text-[16px]">
                  {/* Highlight Bar */}
                  <div className="absolute top-[80px] left-0 right-0 h-[40px] border-t border-b border-[#E5E5E5] pointer-events-none bg-gray-50/30"></div>

                  {/* Year Column */}
                  <div className="flex-1 overflow-y-scroll no-scrollbar snap-y snap-mandatory py-[80px]">
                      {YEARS.map(year => (
                         <div 
                           key={year} 
                           className={`h-[40px] flex items-center justify-center snap-center cursor-pointer ${year === pickerValue.year ? 'text-[#191919] font-medium' : 'text-[#B2B2B2]'}`}
                           onClick={() => setPickerValue(p => ({...p, year}))}
                         >
                            {year}年
                         </div>
                      ))}
                  </div>

                  {/* Month Column */}
                  <div className="flex-1 overflow-y-scroll no-scrollbar snap-y snap-mandatory py-[80px]">
                      {MONTHS.map(month => (
                         <div 
                           key={month} 
                           className={`h-[40px] flex items-center justify-center snap-center cursor-pointer ${month === pickerValue.month ? 'text-[#191919] font-medium' : 'text-[#B2B2B2]'}`}
                           onClick={() => setPickerValue(p => ({...p, month}))}
                         >
                            {month}月
                         </div>
                      ))}
                  </div>

                  {/* Day Column */}
                  <div className="flex-1 overflow-y-scroll no-scrollbar snap-y snap-mandatory py-[80px]">
                      {Array.from({length: getDaysInMonth(pickerValue.year, pickerValue.month)}, (_, i) => i + 1).map(day => (
                         <div 
                           key={day} 
                           className={`h-[40px] flex items-center justify-center snap-center cursor-pointer ${day === pickerValue.day ? 'text-[#191919] font-medium' : 'text-[#B2B2B2]'}`}
                           onClick={() => setPickerValue(p => ({...p, day}))}
                         >
                            {day}日
                         </div>
                      ))}
                  </div>
              </div>

              {/* Action Buttons */}
              <div className="px-4 py-4 flex space-x-4">
                 <button 
                   className="flex-1 h-[48px] bg-[#F2F2F2] text-[#191919] rounded-[8px] text-[17px] font-medium active:bg-[#E5E5E5]"
                   onClick={() => setShowDatePicker(false)}
                 >
                    取消
                 </button>
                 <button 
                   className="flex-1 h-[48px] bg-[#F2F2F2] text-[#191919] rounded-[8px] text-[17px] font-medium active:bg-[#E5E5E5]"
                   onClick={() => setShowDatePicker(false)}
                 >
                    确定
                 </button>
              </div>
           </div>
        </div>
      )}

      {/* Confirmation Dialog - Bottom Sheet Style */}
      {showConfirmDialog && (
        <div className="fixed inset-0 z-[200] flex flex-col justify-end">
            <div className="absolute inset-0 bg-black/50 transition-opacity" onClick={() => setShowConfirmDialog(false)} />
            <div className="bg-white w-full rounded-t-[12px] relative z-10 overflow-hidden pb-[calc(20px+env(safe-area-inset-bottom))]">
                <div className="p-8 pb-10 text-left">
                    <div className="text-[20px] font-bold text-[#191919] mb-3 break-all">
                        文件将发送至{email}
                    </div>
                    <div className="text-[15px] text-[#7F7F7F] leading-relaxed">
                        请确认邮箱地址准确无误，文件包含个人重要隐私信息，请勿随意发送。
                    </div>
                </div>
                <div className="flex space-x-4 px-6">
                    <button 
                        className="flex-1 h-[48px] rounded-[8px] bg-[#F2F2F2] text-[17px] font-medium text-[#191919] active:bg-gray-200 transition-colors"
                        onClick={() => setShowConfirmDialog(false)}
                    >
                        取消
                    </button>
                    <button 
                        className="flex-1 h-[48px] rounded-[8px] bg-[#07C160] text-[17px] font-medium text-white active:bg-[#06ad56] transition-colors"
                        onClick={() => {
                            setShowConfirmDialog(false);
                            if (onSuccess) onSuccess(email);
                        }}
                    >
                        发送
                    </button>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default ProofMaterialPage;