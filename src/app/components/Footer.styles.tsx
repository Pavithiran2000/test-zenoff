import { styled } from "@mui/material/styles";
import Container from "@mui/material/Container";

export const FooterWrap = styled("footer")(({ theme }) => ({
  backgroundColor: "#24303E",
  marginTop: "auto",
  width: "100%",
  [theme.breakpoints.down("sm")]: {
    marginTop: 40,
  },
}));

export const FooterInner = styled(Container)(({ theme }) => ({
  width: "100%",
  maxWidth: 1280,
  height: 80,
  margin: "0 auto",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  [theme.breakpoints.down("sm")]: {
    height: 70,
    paddingLeft: 0,
    paddingRight: 0,
    marginTop: 0,
  },
}));

export const CopyrightNotice = styled("p")(({ theme }) => ({
  margin: 0,
  fontFamily: "Heebo, sans-serif",
  fontWeight: 500,
  fontSize: 16,
  lineHeight: 1,
  color: "#FFFFFF",
  textAlign: "center",
  "& a, & a:visited, & a:active": {
    color: "inherit",
    textDecoration: "underline",
  },
  "& a:hover": {
    textDecoration: "underline", 
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: 12,
    width: "100%",
    maxWidth: 258, 
    margin: "0 auto",
    lineHeight: "22px",
  },
}));
