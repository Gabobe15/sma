import { Box, Card, Grid, TextField, Typography } from "@mui/material";
import React from "react";
import { ContactInfo } from "../data";
import ContactForm from "../components/ContactForm";

export default function Contact() {
  return (
    <Box my={5}>
      <Typography
        variant="h3"
        fontWeight={700}
        textAlign={"center"}
        gutterBottom
      >
        Get in Touch
      </Typography>
      <Typography variant="body1" lineHeight={1.5} textAlign={"center"}>
        Have questions or need assistance? We're here to help. Reach out to us
        through any of the channels below.
      </Typography>
      <Grid container spacing={2}>
        {ContactInfo.map(({ title, body, icon, timing }, index) => (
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
                p: 4,
                height: "100%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                flexDirection: "column",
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
              <Typography gutterBottom variant="h6" fontWeight={600}>
                {title}
              </Typography>
              <Typography variant="body2" lineHeight={1.5} mb={1}>
                {body}
              </Typography>
              <Typography variant="caption">{timing}</Typography>
            </Card>
          </Grid>
        ))}
      </Grid>
      <ContactForm />
    </Box>
  );
}
