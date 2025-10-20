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
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ width: "100%" }}>
      {" "}
      {/* Changed from 250 to 100% */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1, p: 2 }}>
        <ScrollLink
          to="homepage"
          smooth={true}
          duration={500}
          style={{
            display: "flex",
            alignItems: "center",
            textDecoration: "none",
            color: "inherit",
          }}
        >
          <CardMedia
            component="img"
            image="./sma.png"
            alt="SMA Logo"
            sx={{
              height: "40px",
              width: "auto", // Changed from 100% to auto
              objectFit: "contain",
            }}
          />
        </ScrollLink>
        <ScrollLink
          to="homepage"
          smooth={true}
          duration={500}
          style={{
            textDecoration: "none",
            color: "inherit",
          }}
        >
          <Typography
            variant="h6" // Changed from body2 to h6 for consistency
            sx={{
              cursor: "pointer",
              color: theme.palette.text.primary,
              fontWeight: 600,
              ml: 1,
            }}
          >
            Somali Medical Association
          </Typography>
        </ScrollLink>
      </Box>
      <Divider sx={{ width: "100%" }} />
      <List sx={{ width: "100%", p: 0 }}>
        {" "}
        {/* Added full width and removed padding */}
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
              width: "100%", // Ensure full width
            }}
          >
            <ListItem
              button
              sx={{
                width: "100%",
                justifyContent: "center", // Center the text
                "&:hover": {
                  backgroundColor: theme.palette.action.hover, // Better hover feedback
                },
              }}
            >
              <ListItemText
                primary={item.name}
                sx={{
                  textAlign: "left",
                  pr: 2,
                  "& .MuiListItemText-primary": {
                    fontWeight: 500,
                  },
                }}
              />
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
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
            }}
          >
            <ScrollLink
              to="homepage"
              smooth={true}
              duration={500}
              style={{
                display: "flex",
                alignItems: "center",
                textDecoration: "none",
                color: "inherit",
              }}
            >
              <CardMedia
                component="img"
                image="./sma.png"
                alt="SMA Logo"
                sx={{
                  height: "40px",
                  width: "auto",
                  objectFit: "contain",
                  cursor: "pointer",
                }}
              />
            </ScrollLink>

            <ScrollLink
              to="homepage"
              smooth={true}
              duration={500}
              style={{
                textDecoration: "none",
                color: "inherit",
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
                  display: { xs: "none", sm: "block" },
                }}
              >
                Somali Medical Association
              </Typography>
            </ScrollLink>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center" }}>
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
                        "&:hover": {
                          background: "none",
                          color: theme.palette.primary.main,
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
              >
                <MenuIcon />
              </IconButton>
            )}
          </Box>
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
            width: "100%",
            maxWidth: "100%",
          },
        }}
      >
        {drawer}
      </Drawer>
    </>
  );
}
