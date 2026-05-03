import { Input } from '../ui/input';
import { Heading } from '../ui/heading';

export function PropertyDetails() {
  return (
    <section className="rounded-lg bg-zinc-50 p-4 md:p-6 flex flex-col gap-4 w-full">
      <Heading level={2} className="text-lg font-bold mb-2">Property Details</Heading>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="bedrooms" className="text-sm font-medium text-zinc-700">Bedrooms</label>
          <Input id="bedrooms" placeholder="Placeholder" />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="bathrooms" className="text-sm font-medium text-zinc-700">Bathrooms</label>
          <Input id="bathrooms" placeholder="Placeholder" />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="garage-spaces" className="text-sm font-medium text-zinc-700">Garage Spaces</label>
          <Input id="garage-spaces" placeholder="Placeholder" />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="stories" className="text-sm font-medium text-zinc-700">Stories</label>
          <Input id="stories" placeholder="Placeholder" />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="year-built" className="text-sm font-medium text-zinc-700">Year Built</label>
          <Input id="year-built" placeholder="Placeholder" />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="lot-size" className="text-sm font-medium text-zinc-700">Lot Size (sqft)</label>
          <Input id="lot-size" placeholder="Placeholder" />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="hoa-fee" className="text-sm font-medium text-zinc-700">HOA Fee</label>
          <Input id="hoa-fee" placeholder="Placeholder" />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="property-tax" className="text-sm font-medium text-zinc-700">Property Tax</label>
          <Input id="property-tax" placeholder="Placeholder" />
        </div>
      </div>
    </section>
  );
} 
