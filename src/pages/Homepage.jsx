import {
  Box,
  Button,
  ButtonGroup,
  Card,
  CardContent,
  CardMedia,
  Grid,
  Paper,
  Typography,
} from "@mui/material";

// import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { stats } from "../data";
import React from "react";
import { Link } from "react-scroll";
console.log(stats);

export default function Homepage() {
  return (
    <Grid
      container
      spacing={3}
      sx={{
        minHeight: "90vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Grid size={{ xs: 12, md: 6 }}>
        <Typography variant="h3" component={"h1"} fontWeight={700} gutterBottom>
          Transforming Healthcare in Somalia
        </Typography>
        <Typography
          variant="body1"
          sx={{ fontSize: "1.4rem", color: "#575757ff" }}
        >
          Dedicated to providing accessible, quality healthcare services to
          communities across Somalia. Together, we're building a healthier
          future.
        </Typography>
        <Box sx={{ gap: 2, my: 2, borderRadius: 2, p: 2, fontSize: "1rem" }}>
          <Link to="impact" smooth={true} duration={600} offset={-70}>
            <Button variant="contained">Get Involved</Button>
          </Link>
          <Link to="about" smooth={true} duration={600} offset={-70}>
            <Button variant="outlined" sx={{ ml: 2 }}>
              Learn More
            </Button>
          </Link>
        </Box>
        {/* <Box sx={{ gap: 2, my: 2, borderRadius: 2, p: 2, fontSize: "1rem" }}>
          <Button variant="contained">Get Involved</Button>
          
          <Button variant="outlined" sx={{ ml: 2 }}>
            Learn More
          </Button>
        </Box> */}
        <Box sx={{ display: "flex", columnGap: 5, p: 2 }}>
          {stats.map(({ title, body }, index) => (
            <React.Fragment key={index} sx={{ display: "flex" }}>
              <Box>
                <Typography variant="h5" fontWeight={800} gutterBottom>
                  {title}
                </Typography>
                <Typography variant="body2">{body}</Typography>
              </Box>
            </React.Fragment>
          ))}
        </Box>
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <Card sx={{ position: "relative" }}>
          <CardMedia
            component={"img"}
            height={400}
            image="/doctors.jpeg"
            sx={{ objectFit: "cover", borderRadius: 3 }}
          />
          <CardContent
            sx={{
              position: "absolute",
              left: 0,
              bottom: 0,
              bgcolor: "#fff",
              display: "flex",
              gap: 2,
              borderRadius: 2,
            }}
          >
            <Box
              component={"div"}
              sx={{
                bgcolor: "#fef2ec",
                width: "50px",
                height: "50px",
                borderRadius: "50%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <FavoriteBorderIcon sx={{ color: "#d98872" }} />
            </Box>
            <Box component={"div"}>
              <Typography variant="h5" fontWeight={800}>
                98%
              </Typography>
              <Typography variant="body2">Patient Satisfaction</Typography>
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}
