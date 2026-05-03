import React from 'react'
import { SearchPropertyItem } from '../items/search.property-item'
import { SearchListingItem } from '../items/search.listing-item'
import { SearchLeadItem } from '../items/search.lead-item'
import type {
  SearchCategoryListProps,
  PropertySearchItem,
  ListingSearchItem,
  LeadSearchItem
} from '../search.types'

export const SearchCategoryList: React.FC<SearchCategoryListProps> = ({
  items,
  type,
  onItemHover,
  selectedItem
}) => {
  if (!items.length) return null

  const renderContent = () => {
    switch (type) {
      case 'property':
        return items.map((item) => {
          const propertyItem = item as PropertySearchItem;
          const isSelected = selectedItem && selectedItem.id === propertyItem.id;

          return (
            <SearchPropertyItem
              key={propertyItem.id}
              item={propertyItem}
              isSelected={!!isSelected}
              onHover={(item) => onItemHover(item, 'property')}
            />
          );
        });

      case 'listing':
        return items.map((item) => {
          const listingItem = item as ListingSearchItem;
          const isSelected = selectedItem && selectedItem.id === listingItem.id;

          return (
            <SearchListingItem
              key={listingItem.id}
              item={listingItem}
              isSelected={!!isSelected}
              onHover={(item) => onItemHover(item, 'listing')}
            />
          );
        });

      case 'lead':
        return items.map((item) => {
          const leadItem = item as LeadSearchItem;
          const isSelected = selectedItem && selectedItem.id === leadItem.id;

          return (
            <SearchLeadItem
              key={leadItem.id}
              item={leadItem}
              isSelected={!!isSelected}
              onHover={(item) => onItemHover(item, 'lead')}
            />
          );
        });

      default:
        return null;
    }
  };

  return (
    <li>
      <ul className="mt-2 text-sm">
        {renderContent()}
      </ul>
    </li>
  );
}
