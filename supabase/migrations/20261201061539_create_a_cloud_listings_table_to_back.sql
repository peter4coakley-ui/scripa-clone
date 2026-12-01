CREATE TABLE IF NOT EXISTS public.listings (
  id text PRIMARY KEY,
  category text NOT NULL DEFAULT 'Commercial',
  area text NOT NULL DEFAULT 'Central New York, NY',
  img text,
  title text,
  summary text,
  description jsonb DEFAULT '[]'::jsonb,
  specs jsonb DEFAULT '[]'::jsonb,
  map_query text,
  price numeric,
  price_label text,
  beds numeric,
  baths numeric,
  sqft numeric,
  status text DEFAULT 'Available',
  mls_number text,
  listing_agent text,
  office_name text,
  source text DEFAULT 'manual',
  slug text,
  detail_path text,
  coming_soon boolean DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.listings TO anon;
GRANT SELECT ON public.listings TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.listings TO authenticated;
GRANT ALL ON public.listings TO service_role;

ALTER TABLE public.listings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read listings" ON public.listings
  FOR SELECT TO anon USING (true);

CREATE POLICY "Authenticated manage listings" ON public.listings
  FOR ALL TO authenticated
  USING (true) WITH CHECK (true);

INSERT INTO public.listings (id, category, area, img, title, summary, description, specs, map_query, source) VALUES
('listing-1', 'Commercial', 'North Syracuse, NY', 'https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/968b9231-1bd4-4130-89ca-25fac6ff50a7_compressed_Available_445-447-S-Main-Street-1.webp', '445-447 S. Main Street', 'A commercial building on S. Main Street in North Syracuse, offered for medical and business use.', '["445-447 S. Main Street is a commercial property in the Village of North Syracuse, north of the city of Syracuse in Onondaga County.","The building is listed for medical and business occupancy. Space configuration, lease or sale terms and current pricing are confirmed directly by our commercial team.","Request the property file and we will send what is on record along with a time to walk the space."]','["Medical, Business","Available"]','445 S Main St, North Syracuse, NY 13212', 'manual'),
('listing-2', 'Residential', 'Brewerton, NY', 'https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/6955c813-7f78-49a0-9d0d-ae86b194b5d4_compressed_37_3_Henry_Beach_Drive37_mls-e1761323355898.webp', NULL, 'A single family home in Brewerton, on the north shore of Oneida Lake.', '["A single family residential property in Brewerton, an Onondaga County village on the north shore of Oneida Lake.","Bedroom count, lot size and current pricing are confirmed by our residential team before showings are arranged.","Ask for the full listing profile and we will send the details along with available showing times."]','["Single family","Available"]','Brewerton, NY 13029', 'manual'),
('listing-3', 'Commercial', 'Liverpool, NY', 'https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/d06a7ca8-ca34-4a1f-8227-808c8428bfff_compressed_Available_1111-Vine-Street-1.webp', '1111 Vine Street', 'Flex and industrial space at 1111 Vine Street in Liverpool.', '["1111 Vine Street is a commercial property in Liverpool, just north of the city of Syracuse.","The space is listed as flex and industrial, suited to storage, light industrial and business uses. Suite sizes, clear heights and dock access are confirmed by our team.","Request the space profile for current availability and lease terms."]','["Flex space, INDUSTRIAL","Available"]','1111 Vine St, Liverpool, NY 13088', 'manual'),
('listing-4', 'Residential', 'Central New York', 'https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/6955c813-7f78-49a0-9d0d-ae86b194b5d4_compressed_37_3_Henry_Beach_Drive37_mls-e1761323355898.webp', NULL, 'A residential land parcel in the Central New York market.', '["A residential lot listed in the Central New York market.","Parcel size, frontage and utility access vary by site, so our team confirms the specifics before you make the trip.","Ask for the parcel profile and current availability."]','["Lot","Available"]','Central New York, NY', 'manual'),
('listing-5', 'Commercial', 'Baldwinsville, NY', 'https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/52d4e78d-c509-4482-9444-89ddd8966f62_compressed_80-smokey-hollow-road-2-1.webp', '80 Smokey Hollow', 'Commercial space for lease at 80 Smokey Hollow in Baldwinsville.', '["80 Smokey Hollow is a commercial space offered for lease in Baldwinsville, a village on the Seneca River northwest of Syracuse.","Suite size, lease term and build out details are confirmed by our commercial team.","Request the lease profile and we will send the current terms."]','["Space for lease"]','80 Smokey Hollow Rd, Baldwinsville, NY 13027', 'manual'),
('listing-6', 'Residential', 'Central New York', 'https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/31935110-97ae-42d4-be16-00058e7bfa60_compressed_500-N-Peterboro_.webp', NULL, 'A multi family property in the Central New York market.', '["A multi family residential property listed in Central New York, of interest to owner occupants and investors alike.","Unit mix, current rents and operating details are shared by our team on request.","Ask for the full property profile and a time to tour."]','["Multi family","Available"]','Central New York, NY', 'manual'),
('listing-7', 'Commercial', 'West Monroe, NY', 'https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/acb6059a-1967-4538-b30e-b50e30eb6f0b_compressed_2844-st-rte-49-google-maps-sc.webp', '2844 State Route 49', 'A residential home with commercial zoning capabilities on State Route 49 in West Monroe.', '["For sale on State Route 49 in West Monroe, in Oswego County.","The lot is listed with commercial capabilities on the corner of a high traffic, high visibility intersection.","Acreage, frontage, zoning and utility access are confirmed by our team on request."]','["Lot for sale","Commercial capabilities"]','2844 State Route 49, West Monroe, NY 13167', 'manual'),
('listing-8', 'Commercial', 'Liverpool, NY', 'https://storage.helloreaddy.io/project_files/a843699e-03de-4bca-9808-014378623771/ac0715e0-7fa7-4e88-ac14-5043ccd7ba12_compressed_7787-oswego-road-1.webp', '7787 Oswego Road', 'A commercial property in the Central New York market, offered for sale or lease.', '["Commercial property for sale and one unit available for lease, suited to retail, office and mixed use occupancy.","The address, available square footage, lease rate and sale price are confirmed directly by our commercial team before showings are arranged.","Request the property file and we will send what is on record along with a time to walk the space."]','["One space for lease","Building for sale"]','7787 Oswego Rd, Liverpool, NY 13090', 'manual')
ON CONFLICT (id) DO NOTHING;