import { Box, Stack } from '@mui/material';
import EastIcon from '@mui/icons-material/East';
import WestIcon from '@mui/icons-material/West';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper';
import TopPropertyCard from './TopPropertyCard';
import type { Property } from '../../types/property/property';

export default function TopProperties({ properties = [] }: { properties?: Property[] }) {
  const topProperties = [...properties].sort((a, b) => b.propertyRank - a.propertyRank).slice(0, 8);

  return (
    <Stack className="top-properties">
      <Stack className="container">
        <Stack className="info-box">
          <Box className="left">
            <span>Top Properties</span>
            <p>Check out our top properties</p>
          </Box>
          {topProperties.length > 1 && (
            <Box className="right">
              <div className="pagination-box">
                <WestIcon className="swiper-top-prev" />
                <EastIcon className="swiper-top-next" />
              </div>
            </Box>
          )}
        </Stack>
        <Stack className="card-box">
          {topProperties.length === 0 ? (
            <p className="home-section-empty">No properties available yet.</p>
          ) : (
            <Swiper modules={[Navigation, Pagination]} slidesPerView="auto" className="top-property-swiper" spaceBetween={15} navigation={{ nextEl: '.swiper-top-next', prevEl: '.swiper-top-prev' }}>
              {topProperties.map((property) => (
                <SwiperSlide className="top-property-slide" key={property._id}>
                  <TopPropertyCard property={property} />
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </Stack>
      </Stack>
    </Stack>
  );
}
