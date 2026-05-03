import { Select } from '../ui/select';
import { Checkbox, CheckboxGroup, CheckboxField } from '../ui/checkbox';
import { Heading } from '../ui/heading';
import { Strong } from '../ui/text';

const dropdownFields = [
  { label: 'School District', id: 'school-district' },
  { label: 'Heating Type', id: 'heating-type' },
  { label: 'Cooling Type', id: 'cooling-type' },
  { label: 'Flooring', id: 'flooring' },
  { label: 'Roof Type', id: 'roof-type' },
  { label: 'Foundation', id: 'foundation' },
];

const additionalFeatures = [
  'Fireplace', 'Pool', 'Spa/Hot Tub', 'Solar Panels',
  'Security System', 'Smart Home', 'Wine Cellar', 'Home Theater',
  'Guest House', 'Workshop', 'RV Parking', 'Horse Property',
  'Waterfront', 'Gated Community', 'Golf Course',
];

export function FeatureAmenities() {
  return (
    <section className="rounded-lg bg-zinc-50 p-4 md:p-6 flex flex-col gap-6 w-full">
      <Heading level={2} className="text-lg font-bold mb-2">Features & Amenities</Heading>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {dropdownFields.map((field) => (
          <div key={field.id} className="flex flex-col gap-2 w-full">
            <label htmlFor={field.id} className="text-sm font-medium text-zinc-700">{field.label}</label>
            <Select id={field.id}>
              <option value="" disabled selected>Dropdown</option>
              <option value="option1">Option 1</option>
              <option value="option2">Option 2</option>
            </Select>
          </div>
        ))}
      </div>
      <div>
        <Strong className="block mb-2">Additional Features</Strong>
        <CheckboxGroup className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-y-1">
          {additionalFeatures.map((feature) => (
            <CheckboxField key={feature} className='flex items-start !gap-x-2.5'>
              <Checkbox id={feature} className='!mt-0.5' />
              <span className="text-sm text-zinc-950">{feature}</span>
            </CheckboxField>
          ))}
        </CheckboxGroup>
      </div>
    </section>
  );
}
