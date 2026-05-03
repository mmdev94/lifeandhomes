import { useState } from 'react';
import { ListingSummary, ListingSummaryMinimized, ListingSummaryWithTransition } from './listing-summary';

export default {
  title: 'Blocks/ListingSummary',
  component: ListingSummary,
};

export const Default = () => <ListingSummary address="123 Main St, Providence, RI 02806" />;

export const Full = () => (
  <ListingSummary
    mls="123-456"
    listedDate="June 5, 2024"
    daysListed={18}
    address="123 Main St, Providence, RI 02806"
    status="Active"
    propertyType="Single Family Home"
    beds="4"
    baths="3.5"
    sqft="2,500"
    price="$385,000"
    onChangeStatus={() => console.log('Change status clicked')}
    onWithdraw={() => console.log('Withdraw clicked')}
  />
);

export const Minimized = () => <ListingSummaryMinimized address="123 Main St, Providence, RI 02806" />;

export const WithTransition = () => {
  const [isMinimized, setIsMinimized] = useState(false);

  return (
    <div>
      <button
        onClick={() => setIsMinimized(!isMinimized)}
        className="mb-4 px-4 py-2 bg-blue-500 text-white rounded"
      >
        Toggle Minimized ({isMinimized ? 'Minimized' : 'Full'})
      </button>
      <ListingSummaryWithTransition
        mls="123-456"
        listedDate="June 5, 2024"
        daysListed={18}
        address="123 Main St, Providence, RI 02806"
        status="Active"
        propertyType="Single Family Home"
        beds="4"
        baths="3.5"
        sqft="2,500"
        price="$385,000"
        onChangeStatus={() => console.log('Change status clicked')}
        onWithdraw={() => console.log('Withdraw clicked')}
        isMinimized={isMinimized}
      />
    </div>
  );
};

Minimized.parameters = {
  viewport: {
    value: 'mobile',
  },
}; 
