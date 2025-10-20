import { Box, Card, Grid, Typography } from "@mui/material";
import { aboutData } from "../data";

export default function About() {
  return (
    <Box sx={{ mt: 4 }}>
      <Typography
        variant="h3"
        fontWeight={700}
        textAlign={"center"}
        gutterBottom
      >
        About Our Organization
      </Typography>
      <Typography
        variant="body1"
        lineHeight={1.5}
        textAlign={"center"}
        gutterBottom
      >
        Since our establishment, we've been committed to transforming healthcare
        delivery across Somalia through innovation, dedication, and community
        partnership.
      </Typography>
      <Grid container spacing={2}>
        {aboutData.map(({ title, body, icon }, index) => (
          <Grid
            key={index}
            size={{
              xs: 12,
              md: index === aboutData.length - 1 ? 12 : 4,
            }}
            sx={{ mt: 3 }}
          >
            <Card
              sx={{
                mb: 2,
                p: 4,
                height: index === aboutData.length - 1 ? "auto" : "100%",
              }}
            >
              {icon && (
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
              )}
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
    </Box>
  );
}
