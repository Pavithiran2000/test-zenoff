import { styled } from "@mui/material/styles";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";

const textFit = {
  whiteSpace: "normal" as const,
  overflowWrap: "anywhere" as const,
  wordBreak: "break-word" as const,
};

export const TopWrap = styled(Container)(({ theme }) => ({
  width: "100%",
  maxWidth: "none",
  margin: "60px auto 0",
  paddingLeft: 0,
  paddingRight: 0,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: 12,
  [theme.breakpoints.between("sm", "md")]: {
    width: "100%",
    maxWidth: 760,
    margin: "40px auto 0",
    paddingLeft: 16,
    paddingRight: 16,
    gap: 10,
  },

  [theme.breakpoints.down("sm")]: {
    width: "100%",
    maxWidth: "none",
    marginTop: 40,
    marginBottom: 24,
    paddingLeft: 16,
    paddingRight: 16,
    gap: 8,
  },

  [theme.breakpoints.between("md", "lg")]: {
    width: "100%",
    maxWidth: 1100,
    margin: "60px auto 0",
    paddingLeft: 24,
    paddingRight: 24,
    gap: 12,
  },
}));

export const Title = styled("h2")(({ theme }) => ({
  margin: 0,
  fontFamily: "Heebo, sans-serif",
  fontWeight: 700,
  fontSize: 32,
  lineHeight: 1.25,
  color: "#1D3557",
  textAlign: "center",

  [theme.breakpoints.between("sm", "md")]: {
    fontSize: "clamp(24px, 3.2vw, 28px)",
    lineHeight: "clamp(32px, 4vw, 38px)",
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "clamp(22px, 6.5vw, 28px)",
    lineHeight: "clamp(30px, 8vw, 38px)",
  },
}));

export const Sub = styled("p")(({ theme }) => ({
  margin: 0,
  padding: "20px ",
  fontFamily: "Heebo, sans-serif",
  fontWeight: 500,
  fontSize: 18,
  lineHeight: "30px",
  color: "#1F1F1F",
  opacity: 0.7,
  textAlign: "center",
  width: 610,

  [theme.breakpoints.between("md", "lg")]: {
    width: "100%",
    maxWidth: 820,
    padding: "18px 0",
    margin: "0 auto",
    ...textFit,
  },

  [theme.breakpoints.between("sm", "md")]: {
    width: "100%",
    maxWidth: 680,
    padding: "16px 0",
    margin: "0 auto",
    fontSize: "clamp(14px, 2.2vw, 16px)",
    lineHeight: "clamp(22px, 3.2vw, 28px)",
    ...textFit,
  },

  [theme.breakpoints.down("sm")]: {
    width: "100%",
    maxWidth: "none",
    padding: "14px 0",
    marginTop: 0,
    fontSize: "clamp(12px, 3.6vw, 14px)",
    lineHeight: "clamp(20px, 5.6vw, 24px)",
    ...textFit,
  },
}));

export const Cta = styled(Button)(({ theme }) => ({
  width: 240,
  marginTop: 5,
  height: 50,
  fontSize: 18,
  borderRadius: 8,
  textTransform: "none",
  fontWeight: 600,
  backgroundColor: "#1D3557",
  color: "#fff",
  boxShadow: "none",
  "&:hover": {
    backgroundColor: "#162846",
    boxShadow: "none",
  },

  [theme.breakpoints.between("sm", "md")]: {
    width: "clamp(160px, 24vw, 180px)",
    height: "clamp(38px, 6vw, 42px)",
    fontSize: "clamp(12px, 2vw, 14px)",
    marginTop: 5,
  },

  [theme.breakpoints.down("sm")]: {
    width: "clamp(140px, 44vw, 160px)",
    height: "clamp(34px, 9vw, 38px)",
    fontSize: "clamp(12px, 3.2vw, 13px)",
    marginTop: 0,
  },
}));

export const GridWrap = styled(Container)(({ theme }) => ({
  width: "100%",
  maxWidth: "none",
  paddingLeft: 0,
  paddingRight: 0,
  margin: "30px auto",

  [theme.breakpoints.between("md", "lg")]: {
    width: "100%",
    maxWidth: 1100,
    paddingLeft: 24,
    paddingRight: 24,
    margin: "30px auto",
  },

  [theme.breakpoints.between("sm", "md")]: {
    width: "100%",
    maxWidth: 760,
    paddingLeft: 16,
    paddingRight: 16,
    margin: "20px auto",
  },

  [theme.breakpoints.down("sm")]: {
    width: "100%",
    maxWidth: "none",
    paddingLeft: 16,
    paddingRight: 16,
    margin: "2px auto",
  },
}));

export const Cards = styled(Grid)(({ theme }) => ({
  padding: "30px 0px 30px 0px",
  gap: 30,
  alignItems: "stretch",

  [theme.breakpoints.between("md", "lg")]: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 24,
    padding: "18px 0",
  },

  [theme.breakpoints.between("sm", "md")]: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 16,
    padding: "14px 0",
  },

  [theme.breakpoints.down("sm")]: {
    alignItems: "center",
    flexDirection: "column",
    flexWrap: "nowrap",
    width: "100%",
    padding: "8px 0",
    gap: 12,
    margin: "0 auto",
  },
}));

export const Col = styled(Grid)(({ theme }) => ({
  width: 380,
  flex: "0 0 364.01px",
  display: "flex",
  maxWidth: "calc((100% - 60px) / 3)",

  [theme.breakpoints.between("md", "lg")]: {
    width: "100%",
    maxWidth: "none",
    flex: "1 1 calc((100% - 48px) / 3)",
    justifyContent: "center",
  },

  [theme.breakpoints.between("sm", "md")]: {
    width: "100%",
    maxWidth: "none",
    flex: "1 1 calc((100% - 16px) / 2)",
    justifyContent: "center",
    marginBottom: 0,
  },

  [theme.breakpoints.down("sm")]: {
    width: "100%",
    maxWidth: "100%",
    flex: "0 0 100%",
    justifyContent: "center",
    margin: "0 auto",
  },
}));

export const ColFull = styled(Grid)(({ theme }) => ({
  flex: "0 0 364.01",
  display: "flex",
  justifyContent: "center",
  marginLeft: 395,
  maxWidth: "calc((100% - 60px) / 3)",
  "& > div": {
    width: 345,
    maxWidth: "100%",
  },

  [theme.breakpoints.between("md", "lg")]: {
    width: "100%",
    maxWidth: "100%",
    flex: "0 0 100%",
    marginLeft: 0,
    justifyContent: "center",
    "& > div": {
      width: "100%",
      maxWidth: 760,
    },
  },

  [theme.breakpoints.between("sm", "md")]: {
    width: "100%",
    maxWidth: "100%",
    flex: "0 0 100%",
    marginLeft: 0,
    justifyContent: "center",
    "& > div": {
      width: "100%",
      maxWidth: "100%",
    },
  },

  [theme.breakpoints.down("sm")]: {
    width: "100%",
    maxWidth: "100%",
    flex: "0 0 100%",
    marginLeft: 0,
    justifyContent: "center",
    margin: "0 auto",
    "& > div": {
      width: "100%",
      maxWidth: "100%",
    },
  },
}));

export const Card = styled("div")(({ theme }) => ({
  width: "100%",
  background: "#FFFFFF",
  border: "1px solid #E7EDF5",
  borderRadius: 10,
  padding: "20px 9px",
  display: "flex",
  flexDirection: "column",
  gap: 10,
  minHeight: 122,

  [theme.breakpoints.between("md", "lg")]: {
    padding: "18px 12px",
    gap: 8,
    minHeight: "auto",
  },

  [theme.breakpoints.between("sm", "md")]: {
    padding: "18px 12px",
    gap: 8,
    minHeight: "auto",
  },

  [theme.breakpoints.down("sm")]: {
    padding: "18px 12px",
    gap: 8,
    minHeight: "auto",
  },
}));

export const CardHead = styled("h3")(({ theme }) => ({
  margin: 0,
  fontFamily: "Heebo, sans-serif",
  fontWeight: 700,
  fontSize: 24,
  lineHeight: "100%",
  color: "#1D3557",

  [theme.breakpoints.between("md", "lg")]: {
    fontSize: "clamp(18px, 2.2vw, 20px)",
    textAlign: "center",
    ...textFit,
  },

  [theme.breakpoints.between("sm", "md")]: {
    fontSize: "clamp(18px, 2.8vw, 20px)",
    textAlign: "center",
    ...textFit,
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "clamp(18px, 5vw, 20px)",
    textAlign: "center",
    ...textFit,
  },
}));

export const CardText = styled("p")(({ theme }) => ({
  margin: 0,
  fontFamily: "Heebo, sans-serif",
  fontWeight: 500,
  fontSize: 15,
  lineHeight: "30px",
  color: "#1F1F1F",
  opacity: 0.6,
  letterSpacing: 0,
  whiteSpace: "nowrap",
  maxWidth: 300,

  [theme.breakpoints.between("md", "lg")]: {
    fontSize: "clamp(12px, 1.6vw, 14px)",
    lineHeight: "clamp(20px, 2.2vw, 24px)",
    textAlign: "center",
    maxWidth: "100%",
    ...textFit,
  },

  [theme.breakpoints.between("sm", "md")]: {
    fontSize: "clamp(12px, 2vw, 14px)",
    lineHeight: "clamp(20px, 2.6vw, 24px)",
    textAlign: "center",
    maxWidth: "100%",
    ...textFit,
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "clamp(12px, 3.4vw, 13px)",
    marginTop: 8,
    lineHeight: "clamp(20px, 5.6vw, 22px)",
    maxWidth: "100%",
    textAlign: "center",
    ...textFit,
  },
}));
