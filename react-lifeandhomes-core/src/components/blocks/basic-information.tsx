import { Input } from '../ui/input';
import { Heading } from '../ui/heading';

export function BasicInformation() {
  return (
    <section className="rounded-lg bg-zinc-50 p-4 md:p-6 flex flex-col w-full h-full">
      <div className="flex flex-col gap-4 flex-1 justify-center">
        <Heading level={2} className="text-lg font-bold mb-2">Basic Information</Heading>
        <div className="flex flex-col gap-2 w-auto md:w-[317px]">
          <label htmlFor="property-address" className="text-sm font-medium text-zinc-700">Property Address</label>
          <Input id="property-address" placeholder="Placeholder" />
        </div>

        <div className="flex gap-4">
          <div className="flex flex-col gap-2 w-auto md:w-[166px]">
            <label htmlFor="city" className="text-sm font-medium text-zinc-700">City</label>
            <Input id="city" placeholder="Placeholder" />
          </div>
          <div className="flex flex-col gap-2 w-auto md:w-[134px]">
            <label htmlFor="zip-code" className="text-sm font-medium text-zinc-700">Zip Code</label>
            <Input id="zip-code" placeholder="Placeholder" />
          </div>
        </div>

        <div className="flex gap-4">
          <div className="flex flex-col gap-2 w-auto md:w-[166px]">
            <label htmlFor="list-price" className="text-sm font-medium text-zinc-700">List Price</label>
            <Input id="list-price" placeholder="Placeholder" />
          </div>
          <div className="flex flex-col gap-2 w-auto md:w-[134px]">
            <label htmlFor="square-feet" className="text-sm font-medium text-zinc-700">Square Feet</label>
            <Input id="square-feet" placeholder="Placeholder" />
          </div>
        </div>
      </div>
    </section>
  );
} 
