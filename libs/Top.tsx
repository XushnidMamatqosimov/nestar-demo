import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import { Box, Stack } from '@mui/material';
import Link from 'next/link';

const Top = () => {
  return (
    <Stack className="navbar">
      <Stack className="navbar-main">
        <Stack className="container">
          <Box component="div" className="logo-box">
            <Link href="/">
              <img src="/img/logo/logoWhite.svg" alt="Nestar" />
            </Link>
          </Box>
          <Box component="div" className="router-box">
            <Link href="/"><div>Home</div></Link>
            <Link href="/property"><div>Properties</div></Link>
            <Link href="/agent"><div>Agents</div></Link>
            <Link href="/community?articleCategory=FREE"><div>Community</div></Link>
            <Link href="/cs"><div>CS</div></Link>
          </Box>
          <Box component="div" className="user-box">
            <Link href="/account/join">
              <div className="join-box">
                <AccountCircleOutlinedIcon />
                <span>Login / Register</span>
              </div>
            </Link>
            <div className="lan-box">
              <Box component="div" className="flag">
                <img src="/img/flag/langen.png" alt="English" />
              </Box>
            </div>
          </Box>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default Top;
