import { useEffect, useState } from 'react';
import type { NextPage } from 'next';
import { useRouter } from 'next/router';
import { Stack } from '@mui/material';
import withLayoutBasic from '@/libs/layout/LayoutBasics';
import Filter from '@/libs/components/property/Filter';
import PropertyCard from '@/libs/components/property/PropertyCard';
import type { PropertiesInquiry } from '@/libs/types/property/property.input';
import type { Property } from '@/libs/types/property/property';
import useDeviceDetect from '@/libs/hooks/useDeviceDetect';

const initialInput: PropertiesInquiry = {
  page: 1,
  limit: 6,
  search: {
    squaresRange: { start: 0, end: 500 },
    pricesRange: { start: 0, end: 2000000 },
  },
};

const PropertyList: NextPage = () => {
  const device = useDeviceDetect();


  const router = useRouter();
  const [searchFilter, setSearchFilter] = useState<PropertiesInquiry>(initialInput);
  const properties: Property[] = [];

  useEffect(() => {
    if (typeof router.query.input !== 'string') return;
    try {
      const input: unknown = JSON.parse(router.query.input);
      if (input && typeof input === 'object' && 'search' in input &&
        typeof input.search === 'object' && input.search !== null) {
        setSearchFilter({ ...initialInput, ...input, search: input.search as PropertiesInquiry['search'] });
      }
    } catch {
      setSearchFilter(initialInput);
    }
  }, [router.query.input]);


  if (device === "mobile") {
    return <Stack>PropertyList Mobile</Stack>
  } else {
    return (
      <div id="property-list-page" style={{ position: 'relative' }}>
        <Stack className="container">
          <Stack className="property-page">
            <Stack className="filter-config">
              <Filter searchFilter={searchFilter} setSearchFilter={setSearchFilter} initialInput={initialInput} />
            </Stack>
            <Stack className="main-config" mb="76px">
              <Stack className="list-config">
                {properties.length ? properties.map((property) => (
                  <PropertyCard key={property._id} property={property} />
                )) : (
                  <div className="no-data">
                    <img src="/img/icons/icoAlert.svg" alt="" />
                    <p>No properties available yet.</p>
                  </div>
                )}
              </Stack>
            </Stack>
          </Stack>
        </Stack>
      </div>
    );
  }
};

export default withLayoutBasic(PropertyList);
