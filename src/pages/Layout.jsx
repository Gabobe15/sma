import { Container, Box, CssBaseline } from "@mui/material";
import Homepage from "./Homepage";
import About from "./About";
import Services from "./Services";
import Contact from "./Contact";
import Story from "./Story";
import { Element } from "react-scroll";
export default function Layout() {
  return (
    <>
      <CssBaseline />
      <Container maxWidth="lg" sx={{ px: 1 }}>
        <Element name="homepage">
          <Homepage />
        </Element>

        <Element name="about">
          <About />
        </Element>
        <Element name="services">
          <Services />
        </Element>
        <Element name="impact">
          <Story />
        </Element>
        <Element name="contact">
          <Contact />
        </Element>
      </Container>
    </>
  );
}
