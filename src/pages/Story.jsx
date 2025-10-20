import { Box, Button, Card, Grid, Typography } from "@mui/material";
import { impactData } from "../data";

export default function Story() {
  return (
    <Box sx={{ my: 10 }}>
      <Typography
        variant="h3"
        fontWeight={700}
        textAlign={"center"}
        gutterBottom
      >
        Our Impact
      </Typography>
      <Typography
        variant="body1"
        lineHeight={1.5}
        textAlign={"center"}
        gutterBottom
      >
        Through dedication and community partnership, we're making a measurable
        difference in healthcare access and outcomes across Somalia.
      </Typography>
      <Grid container spacing={2}>
        {impactData.map(({ title, body, icon, body2 }, index) => (
          <Grid
            key={index}
            size={{
              xs: 12,
              sm: 6,
              md: 3,
            }}
            sx={{ mt: 3 }}
          >
            <Card
              sx={{
                mb: 2,
                p: 2,
                height: "100%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                flexDirection: "column",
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
              <Typography variant="body1" fontWeight={600} textAlign={"center"}>
                {body}
              </Typography>
              <Typography textAlign={"center"} variant="caption" p={2}>
                {body2}
              </Typography>
            </Card>
          </Grid>
        ))}
      </Grid>
      <Box>
        <Typography variant="h4" my={3} textAlign={"center"} gutterBottom>
          Success Stories
        </Typography>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Card sx={{ p: 3 }}>
              <Button
                sx={{
                  borderRadius: 2,
                  bgcolor: "red",
                  color: "#fff",
                  fontSize: "0.8rem",
                }}
              >
                Maternal Health
              </Button>
              <Typography variant="h6" my={1} fontWeight={600} gutterBottom>
                Safe Deliveries Program
              </Typography>
              <Typography variant="body2">
                Our maternal health initiative has helped over 8,000 mothers
                deliver safely, reducing maternal mortality rates by 45% in the
                regions we serve. Through trained midwives and proper prenatal
                care, we're saving lives.
              </Typography>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Card sx={{ p: 3 }}>
              <Button
                sx={{
                  borderRadius: 2,
                  bgcolor: "blue",
                  color: "#fff",
                  fontSize: "0.8rem",
                }}
              >
                Disease Prevention
              </Button>
              <Typography variant="h6" my={1} fontWeight={600} gutterBottom>
                Vaccination Campaign
              </Typography>
              <Typography variant="body2">
                Our comprehensive vaccination program has immunized over 30,000
                children, significantly reducing preventable diseases and
                creating healthier communities for future generations.
              </Typography>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}
