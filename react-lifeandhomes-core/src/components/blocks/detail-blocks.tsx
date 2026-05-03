import { BasicInformation, PropertyDetails, ListingInformation, FeatureAmenities } from './index';

export function DetailBlocks() {
  return (
    <div className="w-full flex flex-col gap-6 lg:flex-row">
      <div className="flex flex-col gap-6 w-full lg:w-[45.4%]">
        <div className="flex-1">
          <BasicInformation />
        </div>
        <div className="flex-1">
          <ListingInformation />
        </div>
      </div>
      <div className="flex flex-col gap-6 w-full lg:w-[65.7%]">
        <PropertyDetails />
        <FeatureAmenities />
      </div>
    </div>
  );
}
