import { Dropdown, DropdownButton, DropdownMenu, DropdownSection, DropdownHeading } from '@/components/ui/dropdown';
import { Input } from '@/components/ui/input';
import { Checkbox, CheckboxField } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/fieldset';
import { Button } from '@/components/ui/button';
import { ChevronDownIcon } from '@heroicons/react/16/solid';
import { LEAD_STATUS_OPTIONS, LEAD_SOURCE_OPTIONS } from '../../../features/search/search.consts';
import type { LeadFiltersProps } from '../../../features/search/search.types';

export const LeadFilters = ({
  leadStatus,
  leadSource,
  onLeadStatusChange,
  onLeadSourceChange,
  onFilterApply
}: LeadFiltersProps) => {
  return (
    <>
      <Dropdown>
        <DropdownButton>
          <span>Lead Status</span>
          <ChevronDownIcon className="size-4 ml-1" />
        </DropdownButton>
        <DropdownMenu className="p-3">
          <DropdownSection>
            <DropdownHeading className="!text-sm mb-2">Lead Status</DropdownHeading>
            <div className="col-span-full">
              <div className="grid grid-cols-2 gap-2 py-1 px-3.5">
                {LEAD_STATUS_OPTIONS.map(option => (
                  <CheckboxField key={option.value}>
                    <Checkbox
                      checked={leadStatus.includes(option.value)}
                      onChange={(checked) => onLeadStatusChange(option.value, checked)}
                    />
                    <Label>
                      {option.name}
                    </Label>
                  </CheckboxField>
                ))}
              </div>
              <div className="border-t border-zinc-200 dark:border-zinc-700 mt-3 pt-3 px-3.5 w-full">
                <Button
                  className="w-full"
                  onClick={() => onFilterApply('status')}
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
          <span>Lead Source</span>
          <ChevronDownIcon className="size-4 ml-1" />
        </DropdownButton>
        <DropdownMenu className="p-3">
          <DropdownSection>
            <DropdownHeading className="!text-sm mb-2">Lead Source</DropdownHeading>
            <div className="col-span-full">
              <div className="grid grid-cols-2 gap-2 py-1 px-3.5">
                {LEAD_SOURCE_OPTIONS.map(option => (
                  <CheckboxField key={option.value}>
                    <Checkbox
                      checked={leadSource.includes(option.value)}
                      onChange={(checked) => onLeadSourceChange(option.value, checked)}
                    />
                    <Label>
                      {option.name}
                    </Label>
                  </CheckboxField>
                ))}
              </div>
              <div className="border-t border-zinc-200 dark:border-zinc-700 mt-3 pt-3 px-3.5">
                <Button
                  className="w-full"
                  onClick={() => onFilterApply('source')}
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
          <div className='col-span-full'>
            <div className="max-h-[500px] overflow-y-auto">
              <DropdownSection>
                <DropdownHeading className="!text-sm mb-2">Created Date</DropdownHeading>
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
                  <div className="border-t border-zinc-200 dark:border-zinc-700 mt-3 pt-3 px-3.5">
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
          </div>
        </DropdownMenu>
      </Dropdown>
    </>
  );
};
