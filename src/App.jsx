import { CssBaseline } from "@mui/material";
import { Footer, Header } from "./components";
import Layout from "./pages/Layout";

function App() {
  return (
    <>
      <CssBaseline />
      <Header />
      <Layout />
      <Footer />
    </>
  );
}

export default App;
