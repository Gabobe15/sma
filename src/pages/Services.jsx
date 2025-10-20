import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Grid,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Typography,
} from "@mui/material";
import { communityData, serviceData } from "../data";
import React from "react";

export default function Services() {
  return (
    <Box mt={2}>
      <Typography
        variant="h3"
        fontWeight={700}
        textAlign={"center"}
        gutterBottom
      >
        Our Services
      </Typography>
      <Typography
        variant="body1"
        lineHeight={1.5}
        textAlign={"center"}
        gutterBottom
      >
        Comprehensive healthcare solutions designed to meet the diverse needs of
        our communities across Somalia.
      </Typography>
      <Grid container spacing={2}>
        {serviceData.map(({ title, body, icon }, index) => (
          <Grid
            key={index}
            size={{
              xs: 12,
              sm: 6,
              md: 4,
            }}
            sx={{ mt: 3 }}
          >
            <Card
              sx={{
                mb: 2,
                p: 4,
                height: "100%",
              }}
            >
              <Box
                sx={{
                  bgcolor: "#f3f3f3",
                  width: "50px",
                  height: "50px",
                  borderRadius: "50%",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  mb: 2,
                }}
              >
                {icon}
              </Box>
              <Typography gutterBottom variant="h5" fontWeight={600}>
                {title}
              </Typography>
              <Typography
                variant="body2"
                lineHeight={1.5}
                sx={{ fontSize: "1rem", whiteSpace: "pre-line", flex: 1 }}
              >
                {body}
              </Typography>
            </Card>
          </Grid>
        ))}
      </Grid>
      <Grid container spacing={3} mt={3}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card sx={{ position: "relative" }}>
            <CardMedia
              component={"img"}
              height={400}
              image="/community.webp"
              sx={{ objectFit: "cover", borderRadius: 3 }}
            />
          </Card>
        </Grid>
        <Grid
          size={{ xs: 12, md: 6 }}
          sx={{ display: "flex", alignContent: "center", alignItems: "center" }}
        >
          <Box>
            <Typography
              variant="h5"
              fontSize={"1.5rem"}
              component={"h1"}
              fontWeight={800}
              gutterBottom
            >
              Community Health Initiatives
            </Typography>
            <Typography
              variant="body1"
              sx={{ fontSize: "1rem", color: "#575757ff" }}
            >
              Our mobile health teams travel to remote areas, providing
              essential healthcare services, health education, and disease
              prevention programs to communities with limited access to medical
              facilities. future.
            </Typography>
            <List sx={{ "& .MuiListItem-root": { py: 0.3 } }}>
              {communityData.map(({ icon, body }, index) => (
                <ListItem key={index}>
                  <IconButton>
                    {React.cloneElement(icon, { sx: { fontSize: 16 } })}
                  </IconButton>
                  <ListItemText
                    sx={{ fontSize: "0.9rem" }}
                    primary={`${body}
`}
                  />
                </ListItem>
              ))}
            </List>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}
