
import React, { useState } from 'react';
import { Icons } from '../constants';

interface StatisticsPageProps {
  onBack: () => void;
}

const StatisticsPage: React.FC<StatisticsPageProps> = ({ onBack }) => {
  const [filterType, setFilterType] = useState<'expense' | 'income' | 'other'>('income');
  const [monthYear, setMonthYear] = useState('2025年12月');
  const [incomeCount, setIncomeCount] = useState(1);
  const [incomeTotal, setIncomeTotal] = useState('150.00');
  const [chartData, setChartData] = useState([
    { month: '7月', value: 0, label: '¥0.00' },
    { month: '8月', value: 0, label: '¥0.00' },
    { month: '9月', value: 3000, label: '¥3000.00' },
    { month: '10月', value: 5700, label: '¥5700.00' },
    { month: '11月', value: 4000, label: '¥4000.00' },
    { month: '12月', value: 150, label: '¥150.00', year: '2025年' },
  ]);
  const [composition, setComposition] = useState([
    { name: '转账', amount: 150 },
  ]);

  const formatAmount = (val: number) => `¥${val.toFixed(2)}`;

  const handleEditMonthYear = () => {
    const next = window.prompt('编辑年月', monthYear);
    if (next === null) return;
    const value = next.trim();
    if (value) setMonthYear(value);
  };

  const handleEditIncomeSummary = () => {
    const countInput = window.prompt('共收入笔数', incomeCount.toString());
    if (countInput === null) return;
    const parsedCount = Number(countInput.trim());
    const totalInput = window.prompt('合计金额', incomeTotal);
    if (totalInput === null) return;
    const cleanedTotal = totalInput.trim();
    if (!Number.isNaN(parsedCount)) setIncomeCount(parsedCount);
    if (cleanedTotal) setIncomeTotal(cleanedTotal);
  };

  const handleEditBar = (index: number) => {
    const target = chartData[index];
    const input = window.prompt(`编辑${target.month}金额`, target.value.toString());
    if (input === null) return;
    const value = Number(input.trim());
    if (Number.isNaN(value)) return;
    const next = [...chartData];
    next[index] = { ...target, value, label: formatAmount(Math.max(value, 0)) };
    setChartData(next);
  };

  const handleEditComposition = (index: number) => {
    const target = composition[index];
    const nextName = window.prompt('编辑收入来源', target.name);
    if (nextName === null) return;
    const nextAmountInput = window.prompt('编辑金额', target.amount.toString());
    if (nextAmountInput === null) return;
    const parsedAmount = Number(nextAmountInput.trim());
    setComposition(prev => {
      const next = [...prev];
      next[index] = {
        name: nextName.trim() || target.name,
        amount: Number.isNaN(parsedAmount) ? target.amount : parsedAmount,
      };
      return next;
    });
  };

  const maxValue = Math.max(6000, ...chartData.map(item => item.value));
  const compositionTotal = composition.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="fixed inset-0 bg-[#EDEDED] z-[130] flex flex-col overflow-y-auto no-scrollbar">
      {/* Header Section (Green) */}
      <div className="bg-[#07C160] px-4 pt-[calc(10px+env(safe-area-inset-top))] pb-12 text-white relative">
        {/* Top Bar */}
        <div className="flex items-center justify-between mb-6">
           <button onClick={onBack} className="-ml-2 p-2 active:opacity-60">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 6L6 18M6 6l12 12"/>
              </svg>
           </button>
           
           <div className="flex space-x-6 text-[16px] font-medium opacity-90">
               <div className="relative pb-2 cursor-pointer">
                   <span>月账单</span>
                   <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-white"></div>
               </div>
               <div className="opacity-60 cursor-pointer">年账单</div>
           </div>
           
           <div className="w-6"></div> {/* Spacer for centering */}
        </div>

        {/* Date Selector & Filters */}
        <div className="flex justify-between items-start mb-8">
            <div 
              className="flex items-center space-x-1 opacity-90 cursor-pointer"
              onClick={handleEditMonthYear}
            >
                <span className="text-[17px] font-medium">{monthYear}</span>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 9l6 6 6-6"/>
                </svg>
            </div>
            
            <div className="flex space-x-4 text-[13px]">
                <button onClick={() => setFilterType('expense')} className={`${filterType === 'expense' ? 'bg-white text-[#07C160]' : 'opacity-70'} transition-all`}>
                    支出
                </button>
                <button 
                    onClick={() => setFilterType('income')} 
                    className={`${filterType === 'income' ? 'border border-white rounded-[14px] px-3 py-0.5 bg-[#07C160]' : 'opacity-70'}`}
                >
                    收入
                </button>
                <button onClick={() => setFilterType('other')} className={`${filterType === 'other' ? 'bg-white text-[#07C160]' : 'opacity-70'} transition-all`}>
                    其他
                </button>
            </div>
        </div>

        {/* Total Amount */}
        <div 
          className="opacity-80 text-[13px] mb-1 cursor-pointer"
          onClick={handleEditIncomeSummary}
        >
          共收入{incomeCount}笔，合计
        </div>
        <div 
          className="text-[36px] font-bold flex items-baseline cursor-pointer"
          onClick={handleEditIncomeSummary}
        >
            <span className="text-[24px] mr-1">¥</span>{incomeTotal}
        </div>
        
        {/* Abstract decoration (visual cue from screenshot) */}
        <div className="absolute right-0 bottom-8 opacity-10 pointer-events-none overflow-hidden h-24 w-24">
             <div className="bg-white w-full h-full transform rotate-12 rounded-[10px] translate-x-10 translate-y-4"></div>
        </div>
      </div>

      {/* Content Body */}
      <div className="flex-1 px-3 -mt-4 relative z-10 pb-10">
          {/* Tip Bar */}
          <div className="bg-white rounded-[8px] p-4 flex items-center justify-between mb-3 shadow-sm cursor-pointer active:bg-gray-50">
              <div className="flex items-center space-x-2">
                  <div className="w-5 h-5 rounded-full bg-[#07C160] flex items-center justify-center text-white text-[12px] font-bold">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="white" stroke="white" strokeWidth="2"><path d="M4 6h16v12H4z" fill="none"/><path d="M7 10h4M7 14h2" strokeLinecap="round"/></svg>
                  </div>
                  <span className="text-[13px] text-[#7F7F7F]">使用记账本，查看分类统计(餐饮、交通等)</span>
              </div>
              <Icons.ChevronRight />
          </div>

          {/* Chart Section */}
          <div className="bg-white rounded-[8px] p-5 mb-3 shadow-sm">
              <h3 className="text-[15px] text-[#191919] mb-8 font-medium">每月收入对比</h3>
              
              <div className="h-48 flex items-end justify-between px-1">
                  {chartData.map((item, index) => {
                      const heightPercent = (item.value / maxValue) * 100;
                      // Highlight current month
                      const isCurrent = index === chartData.length - 1; 
                      return (
                          <div 
                            key={index} 
                            className="flex flex-col items-center flex-1 group cursor-pointer"
                            onClick={() => handleEditBar(index)}
                          >
                              <div className={`mb-2 text-[10px] scale-90 origin-bottom font-medium transition-colors ${isCurrent ? 'text-[#07C160]' : 'text-[#B2B2B2] group-hover:text-[#07C160]'}`}>
                                  {item.value > 0 ? item.label : '¥0.00'}
                              </div>
                              <div 
                                className={`w-3 rounded-t-[2px] transition-all duration-300 ${isCurrent ? 'bg-[#07C160]' : 'bg-[#CBEFD9]'}`}
                                style={{ height: `${Math.max(heightPercent, 1)}%` }} // Min height for visibility
                              ></div>
                              <div className="mt-3 text-[10px] text-[#B2B2B2] flex flex-col items-center leading-tight">
                                  <span>{item.month}</span>
                                  {item.year && <span className="scale-75 origin-top">{item.year}</span>}
                              </div>
                          </div>
                      );
                  })}
              </div>
          </div>

          {/* Composition Section */}
          <div className="bg-white rounded-[8px] p-5 mb-3 shadow-sm">
              <h3 className="text-[15px] text-[#191919] mb-6 font-medium">当月收入构成</h3>
              
              {composition.map((item, index) => {
                const percent = compositionTotal > 0 ? (item.amount / compositionTotal) * 100 : 0;
                return (
                  <div 
                    key={`${item.name}-${index}`} 
                    className="flex items-center active:opacity-60 cursor-pointer"
                    onClick={() => handleEditComposition(index)}
                  >
                      <div className="w-8 h-8 rounded-full bg-[#07C160] flex items-center justify-center text-white mr-3 shrink-0">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                          </svg>
                      </div>
                      <div className="flex-1 mr-4">
                          <div className="flex justify-between items-center mb-2">
                              <span className="text-[15px] text-[#191919]">{item.name}</span>
                          </div>
                          <div className="w-full bg-[#F2F2F2] rounded-full h-1.5 overflow-hidden">
                              <div 
                                className="bg-[#07C160] h-full rounded-full transition-all" 
                                style={{ width: compositionTotal > 0 ? `${Math.max(percent, 6)}%` : '0%' }}
                              ></div>
                          </div>
                      </div>
                      <div className="text-[14px] text-[#191919] opacity-90 mr-1">{formatAmount(item.amount)}</div>
                      <div className="text-[#B2B2B2]">
                          <Icons.ChevronRight />
                      </div>
                  </div>
                );
              })}
          </div>

          {/* Ranking Section */}
          <div className="bg-white rounded-[8px] p-5 shadow-sm">
              <h3 className="text-[15px] text-[#191919] mb-6 font-medium">当月收入排行榜(前10)</h3>
              
              <div className="flex items-center active:bg-gray-50 -mx-5 px-5 py-2 cursor-pointer transition-colors">
                  <span className="text-[15px] text-[#7F7F7F] w-6">1</span>
                  <div className="w-8 h-8 rounded-full bg-[#07C160] flex items-center justify-center text-white mr-3 shrink-0">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                      </svg>
                  </div>
                  <div className="flex-1 text-[15px] text-[#191919]">{composition[0]?.name || '转账'}</div>
                  <div className="text-[15px] text-[#191919] font-medium mr-1">{composition[0] ? formatAmount(composition[0].amount) : '¥0.00'}</div>
                  <Icons.ChevronRight />
              </div>
          </div>
      </div>
    </div>
  );
};

export default StatisticsPage;
