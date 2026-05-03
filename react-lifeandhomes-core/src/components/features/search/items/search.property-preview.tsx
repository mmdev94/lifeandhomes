import React from 'react'
import { Badge } from '@/components/ui/badge'
import { Subheading } from '@/components/ui/heading'
import type { PropertyPreviewProps } from '../search.types'
import { BADGE_COLORS, PROPERTY_STATUS_COLORS } from '../search.consts'
import { getBedBathCount, getYearBuilt } from '../search.utils'
import { MapPinIcon, CalendarIcon, UserIcon } from '@heroicons/react/24/outline'
import { BanknotesIcon, BuildingOfficeIcon } from '@heroicons/react/20/solid'
import { getPropertyTypeLabel } from '@/components/features/properties/properties.utils'

export const PropertyPreview: React.FC<PropertyPreviewProps> = ({ property }) => {
  const propertyData = property.property || property

  return (
    <div className="p-4 h-full overflow-auto">
      <div className="flex flex-col mb-4">
        <div className="flex items-center justify-between">
          <Subheading className="mr-2 truncate">{property.label || propertyData.unparsed_address}</Subheading>
          <Badge color={BADGE_COLORS.PROPERTY}>Property</Badge>
        </div>
        {property.uuid && (
          <span className="text-xs text-neutral-500 dark:text-neutral-400">
            ID: {property.uuid}
          </span>
        )}
      </div>

      {property.status && (
        <div className="flex items-center mb-4">
          <Badge color={
            property.status === 'Contingent' ? PROPERTY_STATUS_COLORS.CONTINGENT :
              property.status === 'Active' ? PROPERTY_STATUS_COLORS.ACTIVE :
                property.status === 'Pending' ? PROPERTY_STATUS_COLORS.PENDING :
                  property.status === 'Sold' ? PROPERTY_STATUS_COLORS.SOLD :
                    PROPERTY_STATUS_COLORS.DEFAULT
          }>
            {property.status}
          </Badge>
        </div>
      )}

      {propertyData.formatted_address || propertyData.unparsed_address ? (
        <div className="mb-4 flex">
          <MapPinIcon className="size-5 mr-2 text-neutral-400 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">Address</h4>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              {propertyData.formatted_address || propertyData.unparsed_address}
            </p>
          </div>
        </div>
      ) : null}

      {propertyData.property_type && (
        <div className="mb-4 flex">
          <BuildingOfficeIcon className="size-5 mr-2 text-neutral-400 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">Property Type</h4>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              {getPropertyTypeLabel(propertyData.property_type)}
              {propertyData.property_sub_type && propertyData.property_sub_type !== propertyData.property_type && (
                <span className="block text-xs text-neutral-500">{getPropertyTypeLabel(propertyData.property_sub_type)}</span>
              )}
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-3 gap-4 mb-4">
        {propertyData.bedrooms_total ? (
          <div>
            <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">Bedrooms</h4>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              {propertyData.bedrooms_total}
            </p>
          </div>
        ) : property.units && property.units.includes('bed') ? (
          <div>
            <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">Bedrooms</h4>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              {getBedBathCount(property.units).bedrooms || '-'}
            </p>
          </div>
        ) : null}

        {propertyData.bathrooms_total ? (
          <div>
            <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">Bathrooms</h4>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              {propertyData.bathrooms_total}
            </p>
          </div>
        ) : property.units && property.units.includes('bath') ? (
          <div>
            <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">Bathrooms</h4>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              {getBedBathCount(property.units).bathrooms || '-'}
            </p>
          </div>
        ) : null}

        {propertyData.living_area ? (
          <div>
            <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">Size</h4>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              {propertyData.living_area} {propertyData.living_area_units || 'SqFt'}
            </p>
          </div>
        ) : property.size ? (
          <div>
            <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">Size</h4>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              {property.size}
            </p>
          </div>
        ) : null}
      </div>

      {property.financial && (
        <div className="mb-4 flex">
          <BanknotesIcon className="size-5 mr-2 text-neutral-400 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">Price</h4>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              {property.financial}
              {property.financialSub && (
                <span className="block text-xs text-neutral-500">{property.financialSub}</span>
              )}
            </p>
          </div>
        </div>
      )}

      {property.occupant && (
        <div className="mb-4 flex">
          <UserIcon className="size-5 mr-2 text-neutral-400 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">Occupancy</h4>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              {property.occupant}
            </p>
          </div>
        </div>
      )}

      {propertyData.year_built ? (
        <div className="mb-4 flex">
          <CalendarIcon className="size-5 mr-2 text-neutral-400 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">Year Built</h4>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              {propertyData.year_built}
            </p>
          </div>
        </div>
      ) : property.occupantSub && property.occupantSub.includes('Built:') ? (
        <div className="mb-4 flex">
          <CalendarIcon className="size-5 mr-2 text-neutral-400 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">Year Built</h4>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              {getYearBuilt(property.occupantSub) || property.occupantSub.replace('Built:', '').trim()}
            </p>
          </div>
        </div>
      ) : null}

      <div className="grid grid-cols-2 gap-4 mb-4">
        {propertyData.created_at ? (
          <div>
            <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">Created</h4>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              {new Date(propertyData.created_at).toLocaleDateString()}
            </p>
          </div>
        ) : property.listed ? (
          <div>
            <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">Listed Date</h4>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              {property.listed}
            </p>
          </div>
        ) : null}

        {propertyData.updated_at ? (
          <div>
            <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">Last Updated</h4>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              {new Date(propertyData.updated_at).toLocaleDateString()}
            </p>
          </div>
        ) : property.updated ? (
          <div>
            <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">Last Updated</h4>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              {property.updated}
            </p>
          </div>
        ) : null}
      </div>

      {(propertyData.pool_features || propertyData.fitness_center || propertyData.parking_spaces) && (
        <div className="mb-4">
          <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">Features</h4>
          <div className="text-sm text-neutral-600 dark:text-neutral-400">
            {propertyData.pool_features && <p>• Swimming Pool</p>}
            {propertyData.fitness_center && <p>• Fitness Center</p>}
            {propertyData.parking_spaces && propertyData.parking_spaces > 0 && (
              <p>• {propertyData.parking_spaces} Parking {propertyData.parking_spaces > 1 ? 'Spaces' : 'Space'}
                {propertyData.parking_type ? ` (${propertyData.parking_type})` : ''}
              </p>
            )}
          </div>
        </div>
      )}

      {property.source?.email && (
        <div className="mb-4">
          <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">Source</h4>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            {property.source.email}
          </p>
        </div>
      )}

      {property.notes && (
        <div className="mb-4">
          <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">Notes</h4>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            {property.notes}
          </p>
        </div>
      )}

      {propertyData.zoning_designation && (
        <div className="mb-4">
          <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">Zoning</h4>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            {propertyData.zoning_designation}
          </p>
        </div>
      )}
    </div>
  )
}
