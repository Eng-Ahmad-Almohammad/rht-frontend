import { useState } from 'react';
import { useTranslation } from 'react-i18next';

const Tab = ({ tabs, confirm = false }) => {
  const [activeTab, setActiveTab] = useState(0);
  const { t, i18n } = useTranslation(['translation']);

  const locale = i18n.language;

  const handelTabClick = index => {
    if (confirm) {
      const shouldAllowChange = window.confirm(
        locale === 'ar'
          ? 'هل أنت متأكد أنك تريد مغادرة الصفحة؟ قد تفقد تغييراتك.'
          : 'Are you sure you want to switch tabs? Your changes may be lost.'
      );
      if (shouldAllowChange) {
        setActiveTab(index);
        return true;
      }
      return false;
    } else {
      setActiveTab(index);
      return true;
    }
  };

  return (
    <div>
      <div className="flex gap-10 border-b-2 border-black mb-2">
        {tabs?.map((item, index) => (
          <h2
            key={index}
            onClick={() => handelTabClick(index)}
            className="flex-1 text-center cursor-pointer hover:bg-secondary-gray rounded-sm text-xl font-bold"
          >
            {item.name}
            {activeTab === index && (
              <div className="w-full h-1 bg-[darkGreen] rounded-sm " />
            )}
          </h2>
        ))}
      </div>
      <div className="">
        {(tabs && tabs[activeTab].componant) || (
          <div className="flex justify-center items-center h-32 text-secondary-darkGold font-medium">
            {t('noData')}
          </div>
        )}
      </div>
    </div>
  );
};

export default Tab;
