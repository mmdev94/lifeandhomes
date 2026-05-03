import { Dropdown, DropdownButton, DropdownMenu, DropdownSection, DropdownHeading } from '@/components/ui/dropdown';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/fieldset';
import { Button } from '@/components/ui/button';
import { ChevronDownIcon } from '@heroicons/react/16/solid';
import { BEDROOM_OPTIONS, BATHROOM_OPTIONS } from '../../../features/search/search.consts';
import type { ListingFiltersProps } from '../../../features/search/search.types';

export const ListingFilters = ({
  bedroomFilter,
  bathroomFilter,
  priceRange,
  squareFeetRange,
  onBedroomFilterChange,
  onBathroomFilterChange,
  onRangeChange,
  onFilterApply
}: ListingFiltersProps) => {
  return (
    <>
      <Dropdown>
        <DropdownButton>
          <span>{bedroomFilter !== 'Any' ? `${bedroomFilter}bd` : 'Beds'}, {bathroomFilter !== 'Any' ? `${bathroomFilter}ba` : 'Baths'}</span>
          <ChevronDownIcon className="size-4 ml-1" />
        </DropdownButton>
        <DropdownMenu className="p-3">
          <DropdownSection className="mb-3">
            <DropdownHeading className="!text-sm mb-2">Bedrooms</DropdownHeading>
            <div className="col-span-full">
              <div className="grid grid-cols-3 gap-2 px-3.5">
                {BEDROOM_OPTIONS.map(option => (
                  <button
                    key={option.value}
                    className={`text-sm py-2 px-3 rounded-md font-medium ${bedroomFilter === option.name ?
                      'bg-zinc-100 text-zinc-900 dark:bg-zinc-700 dark:text-white' :
                      'bg-transparent text-zinc-600 hover:bg-zinc-50 dark:text-zinc-300 dark:hover:bg-zinc-800'}`}
                    onClick={() => onBedroomFilterChange(option.name)}
                  >
                    {option.name}
                  </button>
                ))}
              </div>
            </div>
          </DropdownSection>
          <DropdownSection>
            <DropdownHeading className="!text-sm mb-2">Bathrooms</DropdownHeading>
            <div className="col-span-full">
              <div className="grid grid-cols-3 gap-2 px-3.5">
                {BATHROOM_OPTIONS.map(option => (
                  <button
                    key={option.value}
                    className={`text-sm py-2 px-3 rounded-md font-medium ${bathroomFilter === option.name ?
                      'bg-zinc-100 text-zinc-900 dark:bg-zinc-700 dark:text-white' :
                      'bg-transparent text-zinc-600 hover:bg-zinc-50 dark:text-zinc-300 dark:hover:bg-zinc-800'}`}
                    onClick={() => onBathroomFilterChange(option.name)}
                  >
                    {option.name}
                  </button>
                ))}
              </div>
            </div>
            <div className="border-t border-zinc-200 dark:border-zinc-700 mt-3 pt-3 px-3.5">
              <Button
                className="w-full"
                onClick={() => onFilterApply('beds-baths')}
              >
                Apply
              </Button>
            </div>
          </DropdownSection>
        </DropdownMenu>
      </Dropdown>

      <Dropdown>
        <DropdownButton>
          <span>Price Range</span>
          <ChevronDownIcon className="size-4 ml-1" />
        </DropdownButton>
        <DropdownMenu className="p-3">
          <DropdownSection>
            <DropdownHeading className="!text-sm mb-2">Price Range</DropdownHeading>
            <div className="col-span-full">
              <div className="flex items-center gap-3 py-2 px-3.5">
                <div className="flex-1">
                  <Label>Min</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 dark:text-zinc-400">$</span>
                    <Input
                      type="number"
                      className="pl-8"
                      value={priceRange.min}
                      onChange={(e) => onRangeChange('price', 'min', e.target.value)}
                      placeholder="Min"
                    />
                  </div>
                </div>
                <div className="text-zinc-300 dark:text-zinc-600 pt-6">—</div>
                <div className="flex-1">
                  <Label>Max</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 dark:text-zinc-400">$</span>
                    <Input
                      type="number"
                      className="pl-8"
                      value={priceRange.max}
                      onChange={(e) => onRangeChange('price', 'max', e.target.value)}
                      placeholder="Max"
                    />
                  </div>
                </div>
              </div>
              <div className="border-t border-zinc-200 dark:border-zinc-700 mt-3 pt-3 px-3.5">
                <Button
                  className="w-full"
                  onClick={() => onFilterApply('price')}
                >
                  Apply
                </Button>
              </div>
            </div>
          </DropdownSection>
        </DropdownMenu>
      </Dropdown>

      <Dropdown>
        <DropdownButton>
          <span>Square Feet</span>
          <ChevronDownIcon className="size-4 ml-1" />
        </DropdownButton>
        <DropdownMenu className="p-3">
          <DropdownSection>
            <DropdownHeading className="!text-sm mb-2">Square Feet Range</DropdownHeading>
            <div className="col-span-full">
              <div className="flex items-center gap-3 py-2 px-3.5">
                <div className="flex-1">
                  <Label>Min</Label>
                  <Input
                    type="number"
                    value={squareFeetRange.min}
                    onChange={(e) => onRangeChange('sqft', 'min', e.target.value)}
                    placeholder="Min"
                  />
                </div>
                <div className="text-zinc-300 dark:text-zinc-600 pt-6">—</div>
                <div className="flex-1">
                  <Label>Max</Label>
                  <Input
                    type="number"
                    value={squareFeetRange.max}
                    onChange={(e) => onRangeChange('sqft', 'max', e.target.value)}
                    placeholder="Max"
                  />
                </div>
              </div>
              <div className="border-t border-zinc-200 dark:border-zinc-700 mt-3 pt-3 px-3.5">
                <Button
                  className="w-full"
                  onClick={() => onFilterApply('sqft')}
                >
                  Apply
                </Button>
              </div>
            </div>
          </DropdownSection>
        </DropdownMenu>
      </Dropdown>

      <Dropdown>
        <DropdownButton>
          <span>More Filters</span>
          <ChevronDownIcon className="size-4 ml-1" />
        </DropdownButton>
        <DropdownMenu className="p-3">
          <div className="max-h-[500px] overflow-y-auto">
            <DropdownSection>
              <DropdownHeading className="!text-sm mb-2">Listing Date</DropdownHeading>
              <div className="col-span-full">
                <div className="flex items-center gap-3 py-2 px-3.5">
                  <div className="flex-1">
                    <Label>From</Label>
                    <Input
                      type="date"
                      placeholder="From"
                    />
                  </div>
                  <div className="text-zinc-300 dark:text-zinc-600 pt-6">—</div>
                  <div className="flex-1">
                    <Label>To</Label>
                    <Input
                      type="date"
                      placeholder="To"
                    />
                  </div>
                </div>
                <div className="border-t border-zinc-200 dark:border-zinc-700 mt-3 pt-3 px-3.5 sticky bottom-0 bg-white dark:bg-zinc-900">
                  <Button
                    className="w-full"
                    onClick={() => onFilterApply('more')}
                  >
                    Apply
                  </Button>
                </div>
              </div>
            </DropdownSection>
          </div>
        </DropdownMenu>
      </Dropdown>
    </>
  );
};
