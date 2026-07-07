import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Container,
  IconButton,
  Menu,
  MenuItem,
  useScrollTrigger
} from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import MenuIcon from '@mui/icons-material/Menu';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { useAuth } from '../context/AuthContext';

function ElevationScroll({ children }) {
  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 0,
  });

  return React.cloneElement(children, {
    elevation: trigger ? 4 : 0,
  });
}

const Navbar = () => {
  const { isAuthenticated, user, signOut, isMentor, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const handleSignOut = async () => {
    await signOut();
    handleCloseUserMenu();
    navigate('/');
  };

  return (
    <ElevationScroll>
      <AppBar position="sticky" sx={{ bgcolor: 'navbar.main' }}>
        <Container maxWidth="lg">
          <Toolbar disableGutters>
            {/* Logo/Brand */}
            <Typography
              variant="h6"
              noWrap
              component={Link}
              to={isAuthenticated ? "/dashboard" : "/"}
              sx={{
                mr: 2,
                display: { xs: 'none', md: 'flex' },
                fontWeight: 700,
                color: 'inherit',
                textDecoration: 'none',
              }}
            >
              Community Dashboard
            </Typography>

            {/* Mobile Menu */}
            {isAuthenticated && (
              <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
                <IconButton
                  size="large"
                  onClick={handleOpenNavMenu}
                  color="inherit"
                >
                  <MenuIcon />
                </IconButton>
                <Menu
                  anchorEl={anchorElNav}
                  open={Boolean(anchorElNav)}
                  onClose={handleCloseNavMenu}
                  sx={{ display: { xs: 'block', md: 'none' } }}
                >
                  <MenuItem onClick={handleCloseNavMenu} component={Link} to="/dashboard">
                    Dashboard
                  </MenuItem>
                  <MenuItem onClick={handleCloseNavMenu} component={Link} to="/enter-details">
                    Enter Full Details
                  </MenuItem>
                  <MenuItem onClick={handleCloseNavMenu} component={Link} to="/view-details">
                    View Details
                  </MenuItem>
                  {isMentor && (
                    <MenuItem onClick={handleCloseNavMenu} component={Link} to="/mentees">
                      My Mentees
                    </MenuItem>
                  )}
                  {isAdmin && (
                    <MenuItem onClick={handleCloseNavMenu} component={Link} to="/admin/dashboard">
                      Admin Panel
                    </MenuItem>
                  )}
                </Menu>
              </Box>
            )}

            {/* Mobile Logo */}
            <Typography
              variant="h6"
              noWrap
              component={Link}
              to={isAuthenticated ? "/dashboard" : "/"}
              sx={{
                mr: 2,
                display: { xs: 'flex', md: 'none' },
                flexGrow: 1,
                fontWeight: 700,
                color: 'inherit',
                textDecoration: 'none',
              }}
            >
              Community Dashboard
            </Typography>

            {/* Desktop Menu */}
            {isAuthenticated && (
              <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, ml: 3 }}>
                <Button
                  component={Link}
                  to="/dashboard"
                  sx={{ my: 2, color: 'white', display: 'block' }}
                >
                  Dashboard
                </Button>
                <Button
                  component={Link}
                  to="/enter-details"
                  sx={{ my: 2, color: 'white', display: 'block' }}
                >
                  Enter Full Details
                </Button>
                <Button
                  component={Link}
                  to="/view-details"
                  sx={{ my: 2, color: 'white', display: 'block' }}
                >
                  View Details
                </Button>
                {isMentor && (
                  <Button
                    component={Link}
                    to="/mentees"
                    sx={{ my: 2, color: 'white', display: 'block' }}
                  >
                    My Mentees
                  </Button>
                )}
                {isAdmin && (
                  <Button
                    component={Link}
                    to="/admin/dashboard"
                    sx={{ my: 2, color: 'white', display: 'block', fontWeight: 600 }}
                  >
                    Admin Panel
                  </Button>
                )}
              </Box>
            )}

            {!isAuthenticated && (
              <Box sx={{ flexGrow: 1 }} />
            )}

            {/* User Menu */}
            <Box sx={{ flexGrow: 0 }}>
              {isAuthenticated ? (
                <>
                  <IconButton onClick={handleOpenUserMenu} sx={{ p: 0, color: 'white' }}>
                    <AccountCircleIcon sx={{ fontSize: 32 }} />
                  </IconButton>
                  <Menu
                    sx={{ mt: '45px' }}
                    anchorEl={anchorElUser}
                    anchorOrigin={{
                      vertical: 'top',
                      horizontal: 'right',
                    }}
                    keepMounted
                    transformOrigin={{
                      vertical: 'top',
                      horizontal: 'right',
                    }}
                    open={Boolean(anchorElUser)}
                    onClose={handleCloseUserMenu}
                  >
                    <MenuItem disabled>
                      <Typography textAlign="center">{user?.name}</Typography>
                    </MenuItem>
                    <MenuItem onClick={handleSignOut}>
                      <Typography textAlign="center">Sign Out</Typography>
                    </MenuItem>
                  </Menu>
                </>
              ) : (
                <Box>
                  <Button
                    component={Link}
                    to="/signin"
                    color="inherit"
                    sx={{ mr: 1 }}
                  >
                    Sign In
                  </Button>
                  <Button
                    component={Link}
                    to="/signup"
                    variant="outlined"
                    sx={{ 
                      color: 'white',
                      borderColor: 'white',
                      '&:hover': {
                        borderColor: 'white',
                        backgroundColor: 'rgba(255, 255, 255, 0.1)'
                      }
                    }}
                  >
                    Sign Up
                  </Button>
                </Box>
              )}
            </Box>
          </Toolbar>
        </Container>
      </AppBar>
    </ElevationScroll>
  );
};

export default Navbar;

