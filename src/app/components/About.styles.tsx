import { styled } from "@mui/material/styles";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";

export const AboutWrap = styled(Container)(({ theme }) => ({
  width: "100%",
  maxWidth: "none",
  margin: "60px auto 0",
  paddingLeft: "0px !important",
  paddingRight: "0px !important",
  boxSizing: "border-box",
  [theme.breakpoints.down("sm")]: {
    width: "100%",
    maxWidth: "none",
    margin: "30px auto 0",
    paddingLeft: "16px !important",
    paddingRight: "16px !important",
    paddingTop: 12,
    overflowX: "hidden",
  },
  [theme.breakpoints.between("sm", "md")]: {
    width: "100%",
    maxWidth: 760,
    margin: "30px auto 0",
    paddingLeft: "16px !important",
    paddingRight: "16px !important",
    paddingTop: 12,
    overflowX: "hidden",
  },
  [theme.breakpoints.between("md", "lg")]: {
    width: "100%",
    maxWidth: 1100,
    margin: "60px auto 0",
    paddingLeft: "24px !important",
    paddingRight: "24px !important",
    overflowX: "hidden",
  },
}));

export const AboutCard = styled("div")(({ theme }) => ({
  width: "100%",
  borderRadius: 10,
  padding: "28px 24px",
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: 16,
  boxSizing: "border-box",
  [theme.breakpoints.between("sm", "md")]: {
    padding: "22px 18px",
    gap: 15,
    alignItems: "center",
  },
  [theme.breakpoints.down("sm")]: {
    padding: "20px 12px",
    gap: 14,
    alignItems: "center",
    marginLeft: 0,
  },
  [theme.breakpoints.between("md", "lg")]: {
    padding: "28px 24px",
  },
}));

export const AboutTitle = styled("h2")(({ theme }) => ({
  margin: 0,
  fontFamily: "Heebo, sans-serif",
  fontWeight: 700,
  fontSize: 42,
  lineHeight: "55px",
  color: "#1D3557",
  [theme.breakpoints.between("md", "lg")]: {
    fontSize: 40,
    lineHeight: "50px",
    textAlign: "center",
    width: "100%",
  },
  [theme.breakpoints.between("sm", "md")]: {
    fontSize: 34,
    lineHeight: "42px",
    textAlign: "center",
    width: "100%",
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: 28,
    lineHeight: "38px",
    textAlign: "center",
    width: "100%",
  },
}));

const responsiveTextFix = {
  whiteSpace: "normal" as const,
  overflowWrap: "anywhere" as const,
  wordBreak: "break-word" as const,
};

export const AboutBody = styled("p")(({ theme }) => ({
  margin: 0,
  fontFamily: "Heebo, sans-serif",
  fontWeight: 500,
  fontSize: 18,
  lineHeight: "30px",
  color: "#1F1F1F",
  opacity: 0.7,
  width: "85%",
  maxHeight: "1080",
  whiteSpace: "nowrap",
  [theme.breakpoints.between("md", "lg")]: {
    width: "100%",
    maxWidth: 980,
    marginInline: "auto",
    textAlign: "center",
    ...responsiveTextFix,
  },
  [theme.breakpoints.between("sm", "md")]: {
    width: "100%",
    maxWidth: 680,
    fontSize: 15,
    lineHeight: "26px",
    textAlign: "center",
    marginInline: "auto",
    ...responsiveTextFix,
  },
  [theme.breakpoints.down("sm")]: {
    width: "100%",
    maxWidth: "100%",
    fontSize: 12,
    lineHeight: "22px",
    textAlign: "center",
    marginInline: "auto",
    ...responsiveTextFix,
  },
}));

export const BrMobile = styled("br")(({ theme }) => ({
  display: "none",
  [theme.breakpoints.down("sm")]: { display: "initial" },
  [theme.breakpoints.down("md")]: { display: "none" },
}));

export const BrDesktop = styled("br")(({ theme }) => ({
  display: "initial",
  [theme.breakpoints.down("sm")]: { display: "none" },
  [theme.breakpoints.down("md")]: { display: "none" },
}));

export const MissionWrap = styled(Grid)(({ theme }) => ({
  width: "100%",
  rowGap: 8,
  maxWidth: "none",
  margin: "50px auto 0",
  paddingLeft: 0,
  paddingRight: 0,
  boxSizing: "border-box",
  [theme.breakpoints.between("md", "lg")]: {
    width: "100%",
    margin: "40px auto 0",
    paddingLeft: 0,
    paddingRight: 0,
  },
  [theme.breakpoints.between("sm", "md")]: {
    width: "100%",
    margin: "30px auto 0",
    paddingLeft: 0,
    paddingRight: 0,
    alignItems: "center",
  },

  [theme.breakpoints.down("sm")]: {
    width: "100%",
    paddingLeft: 0,
    paddingRight: 0,
    marginTop: 30,
    gap: 14,
    alignItems: "center",
  },
}));

export const MissionTitle = styled("h3")(({ theme }) => ({
  margin: 0,
  fontFamily: "Heebo, sans-serif",
  fontWeight: 700,
  color: "#1D3557",
  fontSize: 42,
  lineHeight: "55px",

  [theme.breakpoints.between("md", "lg")]: {
    fontSize: 40,
    lineHeight: "50px",
    textAlign: "center",
    width: "100%",
  },

  [theme.breakpoints.between("sm", "md")]: {
    fontSize: 34,
    lineHeight: "38px",
    textAlign: "center",
    width: "100%",
    marginBottom: 16,
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: 28,
    lineHeight: "38px",
    textAlign: "center",
    width: "100%",
  },
}));

export const MissionText = styled("p")(({ theme }) => ({
  margin: 0,
  fontFamily: "Heebo, sans-serif",
  fontWeight: 500,
  fontSize: 18,
  lineHeight: "30px",
  color: "#1F1F1F",
  opacity: 0.7,
  width: "85%",
  maxHeight: "1080",
  whiteSpace: "nowrap",
  marginTop: 25,

  [theme.breakpoints.between("md", "lg")]: {
    width: "100%",
    maxWidth: 980,
    marginInline: "auto",
    textAlign: "center",
    marginTop: 18,
    ...responsiveTextFix,
  },

  [theme.breakpoints.between("sm", "md")]: {
    width: "100%",
    maxWidth: 680,
    fontSize: 15,
    lineHeight: "26px",
    textAlign: "center",
    marginInline: "auto",
    marginTop: 16,
    ...responsiveTextFix,
  },

  [theme.breakpoints.down("sm")]: {
    width: "100%",
    maxWidth: 350,
    fontSize: 12,
    lineHeight: "22px",
    marginInline: "auto",
    textAlign: "center",
    marginTop: 15,
    ...responsiveTextFix,
  },
}));

export const ValuesWrap = styled("section")(({ theme }) => ({
  width: "100%",
  maxWidth: 1280,
  margin: "50px auto 0",
  paddingLeft: 0,
  paddingRight: 0,
  boxSizing: "border-box",

  [theme.breakpoints.between("md", "lg")]: {
    width: "100%",
    maxWidth: 1280,
    margin: "45px auto 0",
    paddingLeft: 0,
    paddingRight: 0,
  },

  [theme.breakpoints.between("sm", "md")]: {
    width: "100%",
    maxWidth: 900,
    margin: "30px auto 0",
    paddingLeft: 0,
    paddingRight: 0,
  },

  [theme.breakpoints.down("sm")]: {
    width: "100%",
    marginTop: 30,
    paddingLeft: 0,
    paddingRight: 0,
  },
}));

export const ValuesTitle = styled("h3")(({ theme }) => ({
  fontFamily: "Heebo, sans-serif",
  fontWeight: 700,
  fontSize: 42,
  margin: 0,
  color: "#1D3557",
  lineHeight: "55px",

  [theme.breakpoints.between("md", "lg")]: {
    fontSize: 40,
    lineHeight: "50px",
    textAlign: "center",
    width: "100%",
  },

  [theme.breakpoints.between("sm", "md")]: {
    fontSize: 34,
    lineHeight: "38px",
    textAlign: "center",
    width: "100%",
    marginBottom: 18,
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: 28,
    lineHeight: "38px",
    textAlign: "center",
    width: "100%",
    marginBottom: 18,
  },
}));

export const ValuesRow = styled(Grid)(({ theme }) => ({
  justifyContent: "flex-start",
  width: "100%",
  maxWidth: 1280,
  display: "flex",
  flexWrap: "nowrap",
  marginTop: 25,
  gap: 50,
  boxSizing: "border-box",

  [theme.breakpoints.between("md", "lg")]: {
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 24,
  },

  [theme.breakpoints.between("sm", "md")]: {
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 18,
    marginTop: 18,
  },

  [theme.breakpoints.down("sm")]: {
    width: "100%",
    marginTop: 0,
    flexWrap: "wrap",
    gap: 20,
    justifyContent: "center",
  },
}));

export const ValueCol = styled(Grid)(({ theme }) => ({
  width: 355,
  display: "flex",

  [theme.breakpoints.between("md", "lg")]: {
    width: "100%",
    maxWidth: 320,
    justifyContent: "center",
  },

  [theme.breakpoints.between("sm", "md")]: {
    width: "100%",
    maxWidth: 320,
    justifyContent: "center",
  },

  [theme.breakpoints.down("sm")]: {
    width: "100%",
    maxWidth: 320,
    justifyContent: "center",
    marginLeft: 0,
    flex: "unset",
  },
}));

export const ValueCard = styled("div")(({ theme }) => ({
  width: "100%",
  border: "1px solid #E7EDF5",
  borderRadius: 10,
  padding: "60px 20px 50px 20px",
  display: "flex",
  flexDirection: "column",
  lineHeight: "30px",
  gap: 25,
  background: "#FFF",
  boxSizing: "border-box",

  [theme.breakpoints.between("sm", "md")]: {
    padding: "28px 14px",
    gap: 14,
  },

  [theme.breakpoints.down("sm")]: {
    width: "100%",
    maxWidth: 320,
    padding: "28px 12px",
    gap: 12,
    margin: "0 auto",
  },
}));

export const ValueHead = styled("h4")(({ theme }) => ({
  margin: 0,
  fontFamily: "Heebo, sans-serif",
  fontWeight: 700,
  fontSize: 24,
  lineHeight: "100%",
  color: "#1D3557",

  [theme.breakpoints.between("sm", "md")]: {
    fontSize: 20,
    textAlign: "center",
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: 20,
    textAlign: "center",
  },
}));

export const ValueText = styled("p")(({ theme }) => ({
  margin: 0,
  fontFamily: "Heebo, sans-serif",
  fontWeight: 500,
  fontSize: 15,
  letterSpacing: 0,
  whiteSpace: "nowrap",
  color: "#1F1F1F",
  opacity: 0.6,
  maxWidth: 380,

  [theme.breakpoints.between("md", "lg")]: {
    fontSize: 14,
    lineHeight: "24px",
    textAlign: "center",
    maxWidth: "100%",
    ...responsiveTextFix,
  },

  [theme.breakpoints.between("sm", "md")]: {
    fontSize: 13,
    lineHeight: "22px",
    textAlign: "center",
    maxWidth: "100%",
    ...responsiveTextFix,
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: 12,
    lineHeight: "22px",
    maxWidth: "100%",
    textAlign: "center",
    ...responsiveTextFix,
  },
}));
