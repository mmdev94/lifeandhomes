import { useState, useEffect } from 'react';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Heading } from '../ui/heading';

export interface ListingSummaryProps {
  mls?: string;
  listedDate?: string;
  daysListed?: number;
  address: string;
  status?: string;
  propertyType?: string;
  beds?: string;
  baths?: string;
  sqft?: string;
  price?: string;
  onChangeStatus?: () => void;
  onWithdraw?: () => void;
}

export function ListingSummary({
  mls = '123-456',
  listedDate = 'June 5, 2024',
  daysListed = 18,
  address = '123 Main St, Providence, RI 02806',
  status = 'Active',
  propertyType = 'Single Family Home',
  beds = '4',
  baths = '3.5',
  sqft = '2,500',
  price = '$385,000',
  onChangeStatus,
  onWithdraw,
}: ListingSummaryProps) {
  return (
    <div className="bg-white border-y border-zinc-200 px-8 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div>
        <div className="text-xs font-mono text-zinc-800 mb-1">
          MLS# {mls} | Listed: {listedDate} ({daysListed} days)
        </div>
        <Heading level={2} className="font-mono font-bold truncate text-lg md:text-2xl text-zinc-900 mb-1">
          {address}
        </Heading>
        <div className="hidden md:flex flex-wrap items-center gap-2 mt-1 text-xs text-zinc-800 font-mono">
          <Badge color="green">{status}</Badge>
          <span>{propertyType}</span>
          <span className="pl-2">{beds} BR</span>|
          <span className='text-xs'>{baths} BA</span>|
          <span className='text-xs'>{sqft} sqft</span>
          <span className="pl-2">{price}</span>
        </div>
        <div className='flex justify-between md:hidden text-xs'>
          <div className='flex items-center gap-1'>
            <span>{beds} BR |</span>
            <span>{baths} BA |</span>
            <span>{sqft} sqft</span>
          </div>
          <div>
            <span>{propertyType}</span>
          </div>
        </div>
        <div className='flex justify-between md:hidden mb-0 mt-2 md:my-4'>
          <Badge color="green">{status}</Badge>
          <span>{price}</span>
        </div>
      </div>
      <div className="hidden md:flex flex-col gap-2 md:items-end">
        <Button outline onClick={onChangeStatus}>Change Status</Button>
        <Button color="red" onClick={onWithdraw}>Withdraw Listing</Button>
      </div>
    </div>
  );
}

export function ListingSummaryMinimized({ address }: { address: string }) {
  return (
    <div className="bg-white border-b border-zinc-200 px-8 py-3 flex items-center justify-between">
      <div className="flex-1 min-w-0">
        <div className="font-mono font-bold text-lg text-zinc-900 truncate">
          {address}
        </div>
      </div>
    </div>
  );
}

export function ListingSummaryWithTransition({
  isMinimized = false,
  ...props
}: ListingSummaryProps & { isMinimized?: boolean }) {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [currentState, setCurrentState] = useState<'full' | 'minimized'>(isMinimized ? 'minimized' : 'full');

  useEffect(() => {
    if (isMinimized !== (currentState === 'minimized')) {
      setIsTransitioning(true);

      const timer = setTimeout(() => {
        setCurrentState(isMinimized ? 'minimized' : 'full');
        setIsTransitioning(false);
      }, 150);

      return () => clearTimeout(timer);
    }
  }, [isMinimized, currentState]);

  if (currentState === 'minimized') {
    return (
      <div
        className={`transition-all duration-300 ease-in-out ${isTransitioning
          ? 'opacity-0 transform'
          : 'opacity-100 transform'
          }`}
      >
        <ListingSummaryMinimized address={props.address} />
      </div>
    );
  }

  return (
    <div
      className={`transition-all duration-300 ease-in-out ${isTransitioning
        ? 'opacity-0 transform'
        : 'opacity-100 transform'
        }`}
    >
      <ListingSummary {...props} />
    </div>
  );
} 
