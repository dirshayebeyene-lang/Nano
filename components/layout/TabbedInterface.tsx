
import React, { useState } from 'react';
import { Tabs, TabsList, TabsTrigger } from '../ui/Tabs';

interface Tab {
  name: string;
  content: React.ReactNode;
}

interface TabbedInterfaceProps {
  tabs: Tab[];
}

const TabbedInterface: React.FC<TabbedInterfaceProps> = ({ tabs }) => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div>
      <Tabs>
        <TabsList>
          {tabs.map((tab, index) => (
            <TabsTrigger
              key={tab.name}
              isActive={activeTab === index}
              onClick={() => setActiveTab(index)}
            >
              {tab.name}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      <div className="mt-6">
        {tabs[activeTab] && tabs[activeTab].content}
      </div>
    </div>
  );
};

export default TabbedInterface;
