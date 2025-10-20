import {
  Box,
  Divider,
  Grid,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Stack,
  Typography,
} from "@mui/material";
import { navItems, socialMedia } from "../data";
import { Link as ScrollLink } from "react-scroll"; // Fixed import
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import FmdGoodOutlinedIcon from "@mui/icons-material/FmdGoodOutlined";
import CallOutlinedIcon from "@mui/icons-material/CallOutlined";

export default function Footer() {
  console.log(navItems);

  return (
    <>
      <Grid
        container
        spacing={4}
        px={2}
        py={4}
        sx={{ bgcolor: "#000", color: "#fff" }}
      >
        <Grid size={{ xs: 12, sm: 6, md: 3 }} mb={2}>
          <Typography variant="h6" fontWeight={600} gutterBottom color="blue">
            Somalia Health Group
          </Typography>
          <Typography variant="body2">
            Dedicated to providing accessible, quality healthcare services to
            communities across Somalia. Building a healthier future together.
          </Typography>
          {socialMedia.map((social, index) => (
            <IconButton
              key={index}
              color="primary"
              aria-label={social.name}
              onClick={() =>
                window.open(social.link, "_blank", "noopener,noreferrer")
              }
              sx={{
                border: 1,
                my: 2,
                color: "#e1ddebff",
                borderColor: "divider",
                "&:hover": {
                  bgcolor: "#220081ff",
                  color: "#ffffffc2",
                },
              }}
            >
              {social.icon}
            </IconButton>
          ))}
          <Box></Box>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }} mb={2}>
          <Typography variant="h6" fontWeight={600}>
            Quick Links
          </Typography>
          {navItems.map(({ name, offset, path }) => (
            <ScrollLink
              key={name}
              to={path}
              smooth={true}
              duration={500}
              offset={offset}
              style={{
                textDecoration: "none",
                display: "block",
                cursor: "pointer",
              }}
            >
              <Typography variant="body2" sx={{ fontSize: "0.9rem", mb: 0.5 }}>
                {name}
              </Typography>
            </ScrollLink>
          ))}
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }} mb={2}>
          <Typography variant="h6" fontWeight={600}>
            Our Services
          </Typography>
          <Stack spacing={1}>
            <Typography variant="body2">Primary Care</Typography>
            <Typography variant="body2">Mental Health</Typography>
            <Typography variant="body2">Vaccination Programs</Typography>
            <Typography variant="body2">Emergency Care</Typography>
            <Typography variant="body2">Community Outreach</Typography>
          </Stack>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }} mb={2}>
          <Typography variant="h6" fontWeight={600}>
            Contact Us
          </Typography>
          <Stack spacing={1}>
            <Box sx={{ display: "flex", gap: 0.5 }}>
              <FmdGoodOutlinedIcon sx={{ fontSize: "24px" }} /> Jowhara
              <Typography variant="body2" alignItems={"center"}>
                Apartments, Block D, Room 2, KM5, Hodan District, Mogadishu -
                Somalia.
              </Typography>
            </Box>
            <Box sx={{ display: "flex", gap: 0.5 }}>
              <CallOutlinedIcon />
              <Typography variant="body2">+252 61 7677999</Typography>
            </Box>
            <Box sx={{ display: "flex", gap: 0.5 }}>
              <EmailOutlinedIcon /> info@sma.org.so
              <Typography variant="body2"></Typography>
            </Box>
            <Box sx={{ display: "flex", gap: 0.5 }}>
              <AccessTimeOutlinedIcon />
              <Typography variant="body2"> 24/7 Available</Typography>
            </Box>
          </Stack>
        </Grid>
        <Box
          sx={{
            width: "1800px",
            height: "1px",
            bgcolor: "#fff",
            margin: 0,
            padding: 0,
          }}
        />
        <Typography
          variant="caption"
          my={4}
          sx={{ textAlign: "center", width: "100%" }}
        >
          &copy; 2025 Somalia Health Group. All rights reserved.
        </Typography>
      </Grid>
    </>
  );
}
