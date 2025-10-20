import {
  Box,
  Button,
  Container,
  Grid,
  TextField,
  Typography,
} from "@mui/material";
import React, { useState } from "react";
import { toast } from "react-toastify";

export default function ContactForm() {
  const [state, setState] = useState({
    fullname: "",
    email: "",
    subject: "",
    message: "",
  });

  const { fullname, email, subject, message } = state;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setState((state) => ({
      ...state,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Message sent");
    setState({
      fullname: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <Container maxWidth="md">
      <Box
        component={"form"}
        sx={{ my: 8, borderRadius: 4 }}
        onSubmit={handleSubmit}
      >
        <Typography
          variant="h5"
          fontWeight={600}
          mb={"20px"}
          textAlign={"center"}
        >
          Send Us a Message
        </Typography>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              name="fullname"
              label="Fullname"
              placeholder="Full name"
              fullWidth
              required
              value={fullname}
              onChange={handleChange}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              name="email"
              type="email"
              label="email"
              placeholder="Email Address"
              fullWidth
              required
              value={email}
              onChange={handleChange}
            />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <TextField
              name="subject"
              label="Subject"
              placeholder="How can we help you..."
              fullWidth
              required
              value={subject}
              onChange={handleChange}
            />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <TextField
              name="message"
              label="Message"
              placeholder="Tell use more about your enquiry..."
              fullWidth
              required
              value={message}
              onChange={handleChange}
              multiline
              rows={6}
            />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <Button fullWidth variant="contained" sx={{ py: 1 }} type="submit">
              {" "}
              Send Message
            </Button>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
}
