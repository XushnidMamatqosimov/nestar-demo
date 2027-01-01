import useMediaQuery from '@mui/material/useMediaQuery';

export default function useDeviceDetect() {
  return useMediaQuery('(max-width: 767px)') ? 'mobile' : 'desktop';
}
