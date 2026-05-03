import { Dropdown, DropdownButton, DropdownMenu, DropdownSection, DropdownHeading } from '@/components/ui/dropdown';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/fieldset';
import { Checkbox, CheckboxField } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { ChevronDownIcon } from '@heroicons/react/16/solid';
import { PROPERTY_TYPE_OPTIONS, PROPERTY_SUBTYPE_OPTIONS, BEDROOM_OPTIONS, BATHROOM_OPTIONS, AMENITY_OPTIONS } from '../../../features/search/search.consts';
import type { PropertyFiltersProps } from '../../../features/search/search.types';

export const PropertyFilters = ({
  propertyType,
  propertySubType,
  amenities,
  bedroomFilter,
  bathroomFilter,
  squareFeetRange,
  onPropertyTypeChange,
  onPropertySubTypeChange,
  onAmenityChange,
  onBedroomFilterChange,
  onBathroomFilterChange,
  onRangeChange,
  onFilterApply
}: PropertyFiltersProps) => {
  return (
    <>
      <Dropdown>
        <DropdownButton>
          <span>Property Type</span>
          <ChevronDownIcon className="size-4 ml-1" />
        </DropdownButton>
        <DropdownMenu className="p-3">
          <DropdownSection >
            <DropdownHeading className="!text-sm mb-2">Property Type</DropdownHeading>
            <div className="col-span-full">
              <div className="grid grid-cols-2 gap-2.5 py-1 px-3.5">
                {PROPERTY_TYPE_OPTIONS.map(option => (
                  <CheckboxField key={option.value}>
                    <Checkbox
                      checked={propertyType.includes(option.value)}
                      onChange={(checked) => onPropertyTypeChange(option.value, checked)}
                    />
                    <Label
                      htmlFor={option.value}
                    >
                      {option.name}
                    </Label>
                  </CheckboxField>
                ))}
              </div>
              <div className="border-t border-zinc-200 dark:border-zinc-700 mt-3 pt-3 px-3.5">
                <Button className="w-full" onClick={onFilterApply}>Apply</Button>
              </div>
            </div>
          </DropdownSection>
        </DropdownMenu>
      </Dropdown>

      <Dropdown>
        <DropdownButton className="flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-zinc-200 text-sm font-medium hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-800">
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
              <div className="border-t border-zinc-200 dark:border-zinc-700 mt-3 pt-3 px-3.5">
                <Button className="w-full" onClick={onFilterApply}>Apply</Button>
              </div>
            </div>
          </DropdownSection>
        </DropdownMenu>
      </Dropdown>

      <Dropdown>
        <DropdownButton className="flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-zinc-200 text-sm font-medium hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-800">
          <span>Square Feet</span>
          <ChevronDownIcon className="size-4 ml-1" />
        </DropdownButton>
        <DropdownMenu className="p-3">
          <DropdownSection>
            <DropdownHeading className="!text-sm mb-1">Square Feet Range</DropdownHeading>
            <div className="col-span-full">
              <div className="flex items-center gap-3 py-1 px-3.5">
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
                <Button className="w-full" onClick={onFilterApply}>Apply</Button>
              </div>
            </div>
          </DropdownSection>
        </DropdownMenu>
      </Dropdown>

      <Dropdown>
        <DropdownButton className="flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-zinc-200 text-sm font-medium hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-800">
          <span>Property Sub Type</span>
          <ChevronDownIcon className="size-4 ml-1" />
        </DropdownButton>
        <DropdownMenu className="p-3">
          <DropdownSection>
            <DropdownHeading className="!text-sm mb-2">Property Sub Type</DropdownHeading>
            <div className="col-span-full">
              <div className="grid grid-cols-2 gap-2.5 py-1 px-3.5">
                {PROPERTY_SUBTYPE_OPTIONS.map(option => (
                  <CheckboxField key={option.value}>
                    <Checkbox
                      checked={propertySubType.includes(option.value)}
                      onChange={(checked) => onPropertySubTypeChange(option.value, checked)}
                    />
                    <Label>{option.name}</Label>
                  </CheckboxField>
                ))}
              </div>
              <div className="border-t border-zinc-200 dark:border-zinc-700 mt-3 pt-3 flex justify-end px-3.5">
                <Button onClick={onFilterApply}>Apply</Button>
              </div>
            </div>
          </DropdownSection>
        </DropdownMenu>
      </Dropdown>

      <Dropdown>
        <DropdownButton className="flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-zinc-200 text-sm font-medium hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-800">
          <span>Amenities</span>
          <ChevronDownIcon className="size-4 ml-1" />
        </DropdownButton>
        <DropdownMenu className="p-3">
          <DropdownSection>
            <DropdownHeading className="!text-sm mb-2">Amenities</DropdownHeading>
            <div className="col-span-full">
              <div className="grid grid-cols-2 gap-2.5 py-1 px-3.5">
                {AMENITY_OPTIONS.map(option => (
                  <CheckboxField key={option.value}>
                    <Checkbox
                      checked={amenities.includes(option.value)}
                      onChange={(checked) => onAmenityChange(option.value, checked)}
                    />
                    <Label>{option.name}</Label>
                  </CheckboxField>
                ))}
              </div>
              <div className="border-t border-zinc-200 dark:border-zinc-700 mt-3 pt-3 px-3.5">
                <Button className="w-full" onClick={onFilterApply}>Apply</Button>
              </div>
            </div>
          </DropdownSection>
        </DropdownMenu>
      </Dropdown>

      <Dropdown>
        <DropdownButton className="flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-zinc-200 text-sm font-medium hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-800">
          <span>More Filters</span>
          <ChevronDownIcon className="size-4 ml-1" />
        </DropdownButton>
        <DropdownMenu className="p-3">
          <div className="col-span-full">
            <div className="max-h-[500px] overflow-y-auto">
              <DropdownSection className="mb-4">
                <DropdownHeading className="!text-sm mb-2">Year Built</DropdownHeading>
                <div className="col-span-full">
                  <div className="flex items-center gap-3 py-2 px-3.5">
                    <div className="flex-1">
                      <Label>Min</Label>
                      <Input
                        type="number"
                        placeholder="Min"
                      />
                    </div>
                    <div className="text-zinc-300 dark:text-zinc-600 pt-6">—</div>
                    <div className="flex-1">
                      <Label>Max</Label>
                      <Input
                        type="number"
                        placeholder="Max"
                      />
                    </div>
                  </div>
                </div>
              </DropdownSection>

              <DropdownSection className="mb-4">
                <DropdownHeading className="!text-sm mb-2">Lot Size (acres)</DropdownHeading>
                <div className="col-span-full">
                  <div className="flex items-center gap-3 py-2 px-3.5">
                    <div className="flex-1">
                      <Label>Min</Label>
                      <Input
                        type="number"
                        placeholder="Min"
                      />
                    </div>
                    <div className="text-zinc-300 dark:text-zinc-600 pt-6">—</div>
                    <div className="flex-1">
                      <Label>Max</Label>
                      <Input
                        type="number"
                        placeholder="Max"
                      />
                    </div>
                  </div>
                </div>
              </DropdownSection>

              <DropdownSection>
                <DropdownHeading className="!text-sm mb-2">Stories</DropdownHeading>
                <div className="col-span-full">
                  <div className="flex items-center gap-3 py-2 px-3.5">
                    <div className="flex-1">
                      <Label>Min</Label>
                      <Input
                        type="number"
                        placeholder="Min"
                      />
                    </div>
                    <div className="text-zinc-300 dark:text-zinc-600 pt-6">—</div>
                    <div className="flex-1">
                      <Label>Max</Label>
                      <Input
                        type="number"
                        placeholder="Max"
                      />
                    </div>
                  </div>
                  <div className="border-t border-zinc-200 dark:border-zinc-700 mt-3 pt-3 px-3.5 sticky bottom-0">
                    <Button className="w-full" onClick={onFilterApply}>Apply</Button>
                  </div>
                </div>
              </DropdownSection>
            </div>
          </div>
        </DropdownMenu>
      </Dropdown>
    </>
  );
};
