import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { SearchPage } from "@/components/pages/search.page";

export const Route = createFileRoute("/app/search")({
  validateSearch: z.object({
    // Basic search query
    q: z.string().optional(),
    category: z.enum(['property', 'listing', 'lead']).optional(),

    // Property filters
    property_type: z.string().optional(),
    property_sub_type: z.string().optional(),
    bedrooms_total: z.string().optional(),
    bathrooms_total: z.string().optional(),
    living_area_min: z.string().optional(),
    living_area_max: z.string().optional(),

    // Amenity filters (as boolean flags)
    pool_features: z.enum(['true']).optional(),
    fitness_center: z.enum(['true']).optional(),
    elevator_yn: z.enum(['true']).optional(),
    business_center: z.enum(['true']).optional(),
    concierge: z.enum(['true']).optional(),
    doorman: z.enum(['true']).optional(),
    rooftop_deck: z.enum(['true']).optional(),
    party_room: z.enum(['true']).optional(),
    pet_friendly: z.enum(['true']).optional(),
    storage_unit: z.enum(['true']).optional(),

    // Listing filters
    list_price_min: z.string().optional(),
    list_price_max: z.string().optional(),

    // Lead filters
    status: z.string().optional(),
    source_of_lead: z.string().optional(),
  }),
  component: SearchPage,
});
