import { Input } from '../ui/input'
import { Select } from '../ui/select'
import { Heading } from '../ui/heading'

const statusOptions = [
  { value: 'active', label: 'Active' },
  { value: 'pending', label: 'Pending' },
  { value: 'sold', label: 'Sold' },
]
const coListAgentOptions = [
  { value: 'jane', label: 'Jane Smith' },
  { value: 'john', label: 'John Doe' },
]

export function ListingInformation() {
  return (
    <section className="rounded-lg bg-zinc-50 p-4 md:p-6 flex flex-col w-full h-full">
      <div className="flex flex-col gap-4 flex-1 justify-center">
        <Heading level={2} className="text-lg font-bold mb-2 font-mono">Listing Information</Heading>
        <div className="grid grid-cols-2 gap-4 md:flex md:gap-4">
          <div className="flex flex-col gap-2 col-span-1 w-full md:w-[166px]">
            <label htmlFor="status" className="text-sm font-medium text-zinc-700">Status</label>
            <Select id="status" defaultValue="active">
              {statusOptions.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </Select>
          </div>
          <div className="flex flex-col gap-2 col-span-1 w-full md:w-[134px]">
            <label htmlFor="list-date" className="text-sm font-medium text-zinc-700">List Date</label>
            <Input id="list-date" type="date" placeholder="DATE FIELD" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 md:flex md:gap-4">
          <div className="flex flex-col gap-2 col-span-1 w-full md:w-[166px]">
            <label htmlFor="city" className="text-sm font-medium text-zinc-700">City</label>
            <Input id="city" placeholder="Placeholder" />
          </div>
          <div className="flex flex-col gap-2 col-span-1 w-full md:w-[134px]">
            <label htmlFor="co-list-agent" className="text-sm font-medium text-zinc-700">Co-list Agent</label>
            <Select id="co-list-agent" defaultValue="jane">
              {coListAgentOptions.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </Select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 md:flex md:gap-4">
          <div className="flex flex-col gap-2 col-span-1 w-full md:w-[166px]">
            <label htmlFor="commission" className="text-sm font-medium text-zinc-700">Commission</label>
            <Input id="commission" placeholder="2.5%" />
          </div>
          <div className="flex flex-col gap-2 col-span-1 w-full md:w-[134px]">
            <label htmlFor="square-feet" className="text-sm font-medium text-zinc-700">Square Feet</label>
            <Input id="square-feet" placeholder="Placeholder" />
          </div>
        </div>
      </div>
    </section>
  )
}
