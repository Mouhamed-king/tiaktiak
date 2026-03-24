import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import svgPaths from "../../imports/svg-1hdjdbuunt";
import { supabase } from "../../lib/supabase";

interface HistoryItem {
  id: string;
  type: 'Livraison' | 'Transport';
  description: string;
  time: string;
  date: string;
}

export default function HistoryScreen() {
  const navigate = useNavigate();
  const [showAll, setShowAll] = useState(false);
  
  const historyItems: HistoryItem[] = [
    {
      id: '1',
      type: 'Livraison',
      description: 'Colis livré de Sicap Mbao à Baobab',
      time: '12 : 23',
      date: 'Le 18 novembre 2025'
    },
    {
      id: '2',
      type: 'Livraison',
      description: 'Colis livré de Keur massar à Bourguiba',
      time: '09 : 45',
      date: 'Le 14 novembre 2025'
    },
    {
      id: '3',
      type: 'Transport',
      description: 'Client transprté de Keur massar à Bourguiba',
      time: '20 : 56',
      date: 'Le 28 septembre 2025'
    },
    {
      id: '4',
      type: 'Livraison',
      description: 'Colis livré de Mermoz à Ouakam',
      time: '15 : 43',
      date: 'Le 16 Aoùt 2025'
    }
  ];

  const displayedItems = showAll ? historyItems : historyItems.slice(0, 4);

  return (
    <div className="bg-white overflow-clip relative rounded-[20px] size-full max-w-[430px] mx-auto" data-name="iPhone 14 & 15 Pro Max - 40">
      <div className="absolute bg-black h-[5px] left-[147px] top-[908px] w-[136px]" />
      
      <button 
        onClick={() => navigate('/home')}
        className="absolute h-[44px] left-[38px] overflow-clip top-[46px] w-[41px] hover:opacity-70 transition-opacity" 
        data-name="arrow_back"
      >
        <div className="absolute inset-[16.67%]" data-name="icon">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.3333 29.3333">
            <path d={svgPaths.pa8e3300} fill="var(--fill-0, #1D1B20)" id="icon" />
          </svg>
        </div>
      </button>
      
      <p className="absolute font-['Aclonica:Regular',sans-serif] h-[40px] leading-[normal] left-[215px] not-italic text-[35px] text-black top-[83px] w-[204px]">Historique</p>
      
      <div className="absolute h-[151px] left-[139px] overflow-clip top-[155px] w-[152px]" data-name="account_circle">
        <div className="absolute inset-[8.33%]" data-name="icon">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 126.667 125.833">
            <path d={svgPaths.p1fe31300} fill="var(--fill-0, #EB4D6F)" id="icon" />
          </svg>
        </div>
      </div>

      <div className="absolute left-0 right-0 top-[320px] px-8 space-y-6 max-h-[500px] overflow-y-auto">
        {displayedItems.map((item, index) => (
          <div key={item.id} className="space-y-1">
            <p className="font-['Roboto:Regular',sans-serif] font-normal text-[20px] text-black" style={{ fontVariationSettings: "'wdth' 100" }}>
              {item.type}
            </p>
            <p className="font-['Roboto:Light',sans-serif] font-light text-[15px] text-black pl-4" style={{ fontVariationSettings: "'wdth' 100" }}>
              {item.description}
            </p>
            <div className="flex justify-between pl-4">
              <p className="font-['Roboto:Light',sans-serif] font-light text-[15px] text-black" style={{ fontVariationSettings: "'wdth' 100" }}>
                {item.time}
              </p>
              <p className="font-['Roboto:Light',sans-serif] font-light text-[15px] text-black" style={{ fontVariationSettings: "'wdth' 100" }}>
                {item.date}
              </p>
            </div>
          </div>
        ))}
      </div>
      
      <button
        onClick={() => setShowAll(!showAll)}
        className="absolute left-[189px] overflow-clip size-[48px] top-[813px] hover:opacity-70 transition-opacity" 
        data-name="Arrow down-circle"
      >
        <div className="absolute inset-[8.33%]" data-name="Icon">
          <div className={`absolute inset-[-5%] transition-transform ${showAll ? 'rotate-180' : ''}`}>
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
              <path d={svgPaths.p3d984980} id="Icon" stroke="var(--stroke-0, #1E1E1E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
            </svg>
          </div>
        </div>
      </button>
    </div>
  );
}
