import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Divider,
  useMediaQuery,
  useTheme,
  CardMedia,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { Link as ScrollLink } from "react-scroll";
import { navItems } from "../data";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ width: 250 }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1, p: 2 }}>
        <Typography variant="body2" sx={{ cursor: "pointer" }}>
          <ScrollLink to="homepage"> SMA</ScrollLink>
        </Typography>
      </Box>
      <Divider sx={{ width: "100vw" }} />
      <List>
        {navItems.map((item) => (
          <ScrollLink
            key={item.name}
            to={item.path}
            smooth={true}
            duration={500}
            offset={item.offset}
            style={{
              color: theme.palette.text.primary,
              textDecoration: "none",
              display: "block",
            }}
          >
            <ListItem button>
              <ListItemText primary={item.name} />
            </ListItem>
          </ScrollLink>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <AppBar
        position="sticky"
        sx={{
          bgcolor: "background.paper",
          color: "text.primary",
          minHeight: "60px",
          boxShadow: 2,
          mb: 2,
        }}
      >
        <Toolbar>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              textAlign: "center",
              flexGrow: 1,
              gap: 1,
            }}
          >
            <Typography
              variant="h6"
              component="div"
              sx={{
                cursor: "pointer",
                fontWeight: 700,
                letterSpacing: ".1rem",
                textDecoration: "none",
                color: "#002ab3ff",
                display: { xs: "block", sm: "none", md: "block" },
              }}
            >
              {/* Mobile view  */}
              <ScrollLink to="home"> Somali Medical Association </ScrollLink>
            </Typography>
          </Box>

          {!isMobile && (
            <Box sx={{ display: "flex" }}>
              {navItems.map((item) => (
                <ScrollLink
                  key={item.name}
                  to={item.path}
                  smooth={true}
                  duration={500}
                  offset={item.offset}
                  style={{
                    margin: "0 8px",
                    cursor: "pointer",
                    textDecoration: "none",
                  }}
                >
                  <Button
                    sx={{
                      color: "inherit",
                      "&.hover": {
                        background: "none",
                      },
                    }}
                  >
                    {item.name}
                  </Button>
                </ScrollLink>
              ))}
            </Box>
          )}

          {isMobile && (
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="end"
              onClick={handleDrawerToggle}
              sx={{ ml: 2 }}
            >
              <MenuIcon />
            </IconButton>
          )}
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="top"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          "& .MuiDrawer-paper": {
            width: "auto",
          },
        }}
      >
        {drawer}
      </Drawer>
    </>
  );
}
