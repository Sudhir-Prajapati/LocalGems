import React from 'react';

const RequestTabs = ({ activeTab, setActiveTab, counts }) => {
  const tabs = ['Pending', 'Accepted', 'Rejected', 'Completed'];
  
  return (
    <div className="flex p-1.5 bg-gray-100 rounded-[1.5rem] w-fit">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className={`relative px-8 py-3 rounded-[1.2rem] font-bold text-sm transition-all duration-300
            ${activeTab === tab 
              ? 'bg-white text-purple-  600 shadow-sm shadow-gray-200' 
              : 'text-gray-500 hover:text-gray-700'}`}
        >
          {tab}
          {counts[tab] > 0 && (
            <span className="ml-2 bg-purple-100 text-purple-600 text-[10px] px-2 py-0.5 rounded-full">
              {counts[tab]}
            </span>
          )}
        </button>
      ))}
    </div>
  );
};

export default RequestTabs;