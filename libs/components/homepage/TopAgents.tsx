import { Box, Stack } from '@mui/material';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper';
import TopAgentCard from './TopAgentCard';
import type { Member } from '../../types/member/member';

export default function TopAgents({ agents = [] }: { agents?: Member[] }) {
  return (
    <Stack className="top-agents">
      <Stack className="container">
        <Stack className="info-box">
          <Box className="left">
            <span>Top Agents</span>
            <p>Our top agents are ready to help you</p>
          </Box>
          <Box className="right">
            <Link href="/agent" className="more-box">
              <span>See All Agents</span>
              <img src="/img/icons/rightup.svg" alt="" />
            </Link>
          </Box>
        </Stack>
        <Stack className="wrapper">
          {agents.length === 0 ? (
            <p className="home-section-empty">No agents available yet.</p>
          ) : (
            <>
              {agents.length > 1 && <Box className="switch-btn swiper-agents-prev"><ArrowBackIosNewIcon /></Box>}
              <Box className="card-wrapper">
                <Swiper modules={[Navigation, Pagination]} slidesPerView="auto" className="top-agents-swiper" spaceBetween={29} navigation={{ nextEl: '.swiper-agents-next', prevEl: '.swiper-agents-prev' }}>
                  {agents.map((agent) => (
                    <SwiperSlide className="top-agents-slide" key={agent._id}>
                      <TopAgentCard agent={agent} />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </Box>
              {agents.length > 1 && <Box className="switch-btn swiper-agents-next"><ArrowBackIosNewIcon /></Box>}
            </>
          )}
        </Stack>
      </Stack>
    </Stack>
  );
}
