import { useState } from 'react';

const Tab = ({ tabs, children }) => {
  const [tabNo, setTabNo] = useState(0);

  const handelTabClick = index => {
    setTabNo(index);
  };

  return (
    <div>
      <div className="flex gap-10 border-b-2 border-black">
        {tabs.map((item, index) => (
          <h2
            key={index}
            onClick={() => handelTabClick(index)}
            className="flex-1 text-center"
          >
            {item.name}
            {tabNo === index && (
              <div className="w-full h-1 bg-[darkGreen] rounded-sm">{''}</div>
            )}
          </h2>
        ))}
      </div>
      <div className="min-h-[450px]">{children}</div>
    </div>
  );
};

export default Tab;
