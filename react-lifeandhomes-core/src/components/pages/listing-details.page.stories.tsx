import { ListingDetailsPage } from './listing-details.page';

export default {
  title: 'Pages/ListingDetailsPage',
  component: ListingDetailsPage,
  parameters: {
    viewport: {
      defaultViewport: 'responsive'
    },
    docs: {
      description: {
        component: 'Listing details page using the LayoutNavbar component'
      }
    }
  }
};

export const Default = () => <ListingDetailsPage />;

Default.parameters = {
  viewport: {
    defaultViewport: 'desktop',
  },
};

export const Mobile = () => <ListingDetailsPage />;

Mobile.parameters = {
  viewport: {
    defaultViewport: 'mobile1',
  },
};

export const Tablet = () => <ListingDetailsPage />;

Tablet.parameters = {
  viewport: {
    defaultViewport: 'tablet',
  },
}; 
