import { styled } from "@mui/material/styles";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";

const textFit = {
  whiteSpace: "normal" as const,
  overflowWrap: "anywhere" as const,
  wordBreak: "break-word" as const,
};

export const SupportWrap = styled(Container)(({ theme }) => ({
  width: "100%",
  maxWidth: "none",
  margin: "0 auto",
  paddingLeft: 0,
  paddingRight: 0,
  [theme.breakpoints.between("sm", "md")]: {
    paddingLeft: 0,
    paddingRight: 0,
    margin: "0 auto",
  },

  [theme.breakpoints.down("sm")]: {
    paddingLeft: 16,
    paddingRight: 16,
  },

  [theme.breakpoints.between("md", "lg")]: {
    paddingLeft: 0,
    paddingRight: 0,
  },
}));

export const SupportRow = styled(Grid)(({ theme }) => ({
  width: 1280,
  maxWidth: "100%",
  margin: "0 auto",
  alignItems: "flex-start",
  justifyContent: "center",

  [theme.breakpoints.between("md", "lg")]: {
    width: "100%",
    maxWidth: 1100,
    paddingLeft: 24,
    paddingRight: 24,
    margin: "0 auto",
  },

  [theme.breakpoints.between("sm", "md")]: {
    width: "100%",
    maxWidth: 760,
    paddingLeft: 16,
    paddingRight: 16,
    margin: "0 auto",
  },

  [theme.breakpoints.down("sm")]: {
    width: "100%",
    maxWidth: "none",
    paddingLeft: 0,
    paddingRight: 0,
    margin: "0 auto",
  },
}));

export const LaneCol = styled(Grid)(() => ({
  width: "100%",
  flex: "0 0 100%",
  display: "flex",
  flexDirection: "column",
  alignItems: "stretch",
}));

export const SupTop = styled(Container)(({ theme }) => ({
  width: "100%",
  maxWidth: "none",
  margin: "60px auto 0",
  paddingLeft: 0,
  paddingRight: 0,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: 12,
  marginBottom: 40,

  [theme.breakpoints.between("md", "lg")]: {
    width: "100%",
    maxWidth: 1100,
    margin: "60px auto 30px",
    paddingLeft: 0,
    paddingRight: 0,
    gap: 12,
  },

  [theme.breakpoints.between("sm", "md")]: {
    width: "100%",
    maxWidth: 760,
    margin: "40px auto 30px",
    paddingLeft: 0,
    paddingRight: 0,
    gap: 10,
  },

  [theme.breakpoints.down("sm")]: {
    width: "100%",
    maxWidth: "none",
    margin: "60px auto 0",
    paddingLeft: 0,
    paddingRight: 0,
    gap: 10,
    marginBottom: 24,
  },
}));

export const SupTitle = styled("h2")(({ theme }) => ({
  margin: 0,
  fontFamily: "Heebo, sans-serif",
  fontWeight: 700,
  fontSize: 42,
  lineHeight: "55px",
  color: "#1D3557",
  textAlign: "center",

  [theme.breakpoints.between("sm", "md")]: {
    fontSize: 32,
    lineHeight: "42px",
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "clamp(22px, 6.4vw, 28px)",
    lineHeight: "clamp(30px, 8vw, 38px)",
  },
}));

export const SupSub = styled("p")(({ theme }) => ({
  margin: 0,
  fontFamily: "Heebo, sans-serif",
  fontWeight: 500,
  fontSize: 18,
  lineHeight: "30px",
  color: "#1F1F1F",
  opacity: 0.7,
  textAlign: "center",
  width: 666,
  maxWidth: "100%",

  [theme.breakpoints.between("md", "lg")]: {
    width: "100%",
    maxWidth: 820,
    margin: "0 auto",
    ...textFit,
  },

  [theme.breakpoints.between("sm", "md")]: {
    width: "100%",
    maxWidth: 680,
    fontSize: 16,
    lineHeight: "28px",
    margin: "0 auto",
    ...textFit,
  },

  [theme.breakpoints.down("sm")]: {
    width: "100%",
    maxWidth: "min(360px, 100%)",
    fontSize: "clamp(12px, 3.4vw, 14px)",
    lineHeight: "clamp(20px, 5.6vw, 24px)",
    margin: "0 auto",
    ...textFit,
  },
}));

export const FaqWrap = styled(Container)(({ theme }) => ({
  width: "100%",
  maxWidth: 750,
  margin: "24px 175px 0",
  paddingLeft: 0,
  paddingRight: 0,
  "&.MuiContainer-root": { maxWidth: 750 },

  [theme.breakpoints.between("md", "lg")]: {
    width: "100%",
    maxWidth: "min(750px, 100%)",
    margin: "24px auto 0",
    paddingLeft: 0,
    paddingRight: 0,
    transform: "scale(0.96)",
    transformOrigin: "top center",
  },

  [theme.breakpoints.between("sm", "md")]: {
    width: "100%",
    maxWidth: 680,
    margin: "20px auto 0",
    paddingLeft: 0,
    paddingRight: 0,
  },

  [theme.breakpoints.down("sm")]: {
    width: "100%",
    maxWidth: "min(420px, 100%)",
    margin: "20px auto 0",
    paddingLeft: 0,
    paddingRight: 0,
  },
}));

export const FaqCard = styled("div")(({ theme }) => ({
  width: "100%",
  border: "1px solid #919191",
  borderRadius: 10,
  padding: "30px 30px",
  display: "flex",
  flexDirection: "column",
  gap: 28,
  background: "#FFF",
  boxSizing: "border-box",

  [theme.breakpoints.between("sm", "md")]: {
    padding: "26px 20px",
    gap: 22,
  },

  [theme.breakpoints.down("sm")]: {
    padding: "22px 14px",
    gap: 14,
  },
}));

export const FaqItem = styled(Grid)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "64px 1fr",
  alignItems: "start",
  columnGap: 16,
  padding: 0,

  [theme.breakpoints.between("sm", "md")]: {
    gridTemplateColumns: "60px 1fr",
    columnGap: 14,
    padding: 0,
  },

  [theme.breakpoints.down("sm")]: {
    gridTemplateColumns: "40px 1fr",
    columnGap: 12,
    padding: 0,
  },
}));

export const IconBox = styled("div")(({ theme }) => ({
  width: 60,
  height: 60,
  borderRadius: 10,
  background: "#24303E",
  display: "grid",
  placeItems: "center",
  color: "#FFFFFF",
  alignSelf: "start",
  marginTop: -6,

  [theme.breakpoints.between("sm", "md")]: {
    width: 56,
    height: 56,
    borderRadius: 10,
    marginTop: -4,
  },

  [theme.breakpoints.down("sm")]: {
    width: 40,
    height: 40,
    borderRadius: 8,
    marginTop: 2,
  },
}));

export const QTitle = styled("h3")(({ theme }) => ({
  margin: 0,
  fontFamily: "Heebo, sans-serif",
  fontWeight: 700,
  fontSize: 20,
  lineHeight: "100%",
  color: "#1D3557",

  [theme.breakpoints.between("sm", "md")]: {
    fontSize: "clamp(18px, 2.6vw, 20px)",
    ...textFit,
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "clamp(16px, 4.6vw, 18px)",
    lineHeight: "120%",
    ...textFit,
  },
}));

export const QText = styled("p")(({ theme }) => ({
  margin: "10px 0 0",
  fontFamily: "Heebo, sans-serif",
  fontWeight: 500,
  fontSize: 16,
  lineHeight: "30px",
  color: "#1F1F1F",
  opacity: 0.7,

  [theme.breakpoints.between("sm", "md")]: {
    fontSize: "clamp(13px, 2vw, 16px)",
    lineHeight: "clamp(22px, 2.8vw, 30px)",
    marginTop: 10,
    ...textFit,
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "clamp(12px, 3.4vw, 13px)",
    lineHeight: "clamp(20px, 5.6vw, 22px)",
    marginTop: 8,
    letterSpacing: "0%",
    ...textFit,
  },
}));

export const ContactWrap = styled("section")(({ theme }) => ({
  width: "100%",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  margin: "40px 0 60px",
  gap: 8,

  [theme.breakpoints.between("sm", "md")]: {
    margin: "40px auto 60px",
    gap: 8,
  },

  [theme.breakpoints.down("sm")]: {
    margin: "28px auto 0",
    gap: 6,
  },

  [theme.breakpoints.between("md", "lg")]: {
    margin: "40px auto 60px",
  },
}));

export const ContactTitle = styled("h4")(({ theme }) => ({
  margin: 0,
  fontFamily: "Heebo, sans-serif",
  fontWeight: 700,
  fontSize: 24,
  lineHeight: "100%",
  color: "#1D3557",
  textAlign: "center",

  [theme.breakpoints.between("sm", "md")]: {
    fontSize: 24,
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "clamp(18px, 5vw, 20px)",
  },
}));

export const ContactEmailLine = styled("p")(({ theme }) => ({
  margin: 0,
  fontFamily: "Heebo, sans-serif",
  fontWeight: 500,
  fontSize: 20,
  lineHeight: "100%",
  color: "#626262",
  textAlign: "center",

  [theme.breakpoints.between("sm", "md")]: {
    fontSize: 20,
  },

  [theme.breakpoints.down("sm")]: {
    marginTop: 10,
    fontSize: "clamp(13px, 3.6vw, 14px)",
    ...textFit,
  },
}));

export const ContactEmail = styled("a")({
  color: "#027B96",
  textDecoration: "underline",
  fontWeight: 500,
  ":hover": { textDecoration: "underline", opacity: 0.9 },
});
