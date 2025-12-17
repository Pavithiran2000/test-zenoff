import { styled } from "@mui/material/styles";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";

export const PrivacyWrap = styled(Container)(({ theme }) => ({
  width: "100%",
  maxWidth: "none",
  margin: "0 auto",
  paddingLeft: 0,
  paddingRight: 0,
  overflowX: "hidden",
  [theme.breakpoints.between("sm", "md")]: {
    paddingLeft: "5%",
    paddingRight: "5%",
  },
}));

export const TitleRow = styled(Grid)(({ theme }) => ({
  width: 1200,
  margin: "60px auto 0",
  display: "flex",
  justifyContent: "center",
  [theme.breakpoints.down("md")]: {
    width: "100%",
    margin: "40px auto 0",
  },
  [theme.breakpoints.down("sm")]: {
    width: 350.43,
    margin: "30px auto 0",
    padding: 0,
  },
}));

export const PageTitle = styled("h2")(({ theme }) => ({
  margin: "10px 100px 30px 0px",
  fontFamily: "Heebo, sans-serif",
  fontWeight: 700,
  fontSize: 42,
  lineHeight: "55px",
  color: "#1D3557",
  textAlign: "center",
  [theme.breakpoints.down("md")]: {
    fontSize: 36,
    lineHeight: "46px",
    margin: "0 auto 30px",
    maxWidth: "100%",
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: 28,
    lineHeight: "38px",
    margin: "0 auto 40px 65px",             
    maxWidth: 350.43,
  },
}));

export const BodyRow = styled(Grid)(({ theme }) => ({
  width: 1080,
  margin: "30px -20px 60px",
  display: "flex",
  flexDirection: "column",
  rowGap: 30,
  [theme.breakpoints.down("md")]: {
    width: "100%",
    margin: "30px auto 60px",
  },
  [theme.breakpoints.down("sm")]: {
    width: 370,
    margin: "20px 8px 4px 20px",
    rowGap: 20,
  },
}));

export const Section = styled("section")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  rowGap: 10,
  [theme.breakpoints.down("md")]: {
    width: "100%",
    maxWidth: "100%",
  },
  [theme.breakpoints.down("sm")]: {
    rowGap: 5,
  },
}));

export const SectionHead = styled("h3")(({ theme }) => ({
  margin: 0,
  fontFamily: "Heebo, sans-serif",
  fontWeight: 700,
  fontSize: 24,
  lineHeight: "100%",
  color: "#1D3557",
  [theme.breakpoints.down( "md")]: {
    fontSize: 22,
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: 20,
    lineHeight: "100%",
  },
  "& .num": {
    textAlign: "right",
    fontVariantNumeric: "tabular-nums",
    fontFeatureSettings: '"tnum" 1',
  },
}));

export const SectionText = styled("p")(({ theme }) => ({
  margin: "15px 10px",
  fontFamily: "Heebo, sans-serif",
  fontWeight: 500,
  fontSize: 18,
  lineHeight: "30px",
  color: "#1F1F1F",
  opacity: 0.7,
  letterSpacing: "0px",
  [theme.breakpoints.down("md")]: {
    margin: "15px 0",
    fontSize: 16,
    lineHeight: "28px",
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: 12,
    lineHeight: "22px",
    whiteSpace: "normal",
  },
}));

export const Bullets = styled("ul")(({ theme }) => ({
  margin: "15px 20px",
  paddingLeft: 18,
  listStyle: "disc",
  fontFamily: "Heebo, sans-serif",
  fontWeight: 500,
  fontSize: 18,
  lineHeight: "30px",
  color: "#1F1F1F",
  opacity: 0.7,
  [theme.breakpoints.down("md")]: {
    margin: "10px 0",
    paddingLeft: 18,
    fontSize: 16,
    lineHeight: "28px",
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: 12,
    lineHeight: "22px",
    paddingLeft: 13,
    marginTop: 10,
    marginBottom: 5,
  },
}));

export const MailLink = styled("a")(({ theme }) => ({
  color: "#027B96",
  textDecoration: "underline",
  fontWeight: 500,

  [theme.breakpoints.down("sm")]: {
    fontSize: 12,
    lineHeight: "22px",
  },
}));

export const EmailLead = styled("span")(({ theme }) => ({
  color: "#626262",          
  fontFamily: "Heebo, sans-serif",
  fontWeight: 500,
  fontSize: 18,
  lineHeight: "30px",
  margin: "0px",
  [theme.breakpoints.down("md")]: {
    fontSize: 16,
    lineHeight: "28px",
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: 12,
    lineHeight: "22px",
    margin: "1px 1px 0", 
  },
}));

export const ListLead = styled("p")(({ theme }) => ({
  margin: "0 10px -25px",              
  fontFamily: "Heebo, sans-serif",
  fontWeight: 500,
  fontSize: 18,
  lineHeight: "30px",
  color: "#1F1F1F",
  opacity: 0.7,
  marginTop: 15,
  [theme.breakpoints.down("md")]: {
    fontSize: 16,
    lineHeight: "28px",
    margin: "10px 0 -20px",
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: 12,
    lineHeight: "22px",
    margin: "0 10px",  
    marginBottom: -15,    
    marginTop: 15,          
  },
}));

export const ListTail = styled("p")(({ theme }) => ({
  margin: "4px 10px 0",         
  fontFamily: "Heebo, sans-serif",
  fontWeight: 500,
  fontSize: 18,
  lineHeight: "30px",
  color: "#1F1F1F",
  opacity: 0.7,
  [theme.breakpoints.down("md")]: {
    fontSize: 16,
    lineHeight: "28px",
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: 12,
    lineHeight: "22px",
    margin: "1px 10px 0",            
  },
}));

export const numBox = { 
  display: "inline-block", width: "3ch", textAlign: "right" as const };