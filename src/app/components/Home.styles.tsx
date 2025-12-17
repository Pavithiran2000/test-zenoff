import { styled } from "@mui/material/styles";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import Image from "next/image";
import ApartmentIcon from "@mui/icons-material/Apartment";
import Groups2Icon from "@mui/icons-material/Groups2";
import VerifiedIcon from "@mui/icons-material/Verified";
import GppGoodIcon from "@mui/icons-material/GppGood";

export const HomeWrap = styled(Container)(({ theme }) => ({
  width: "100%",
  maxWidth: "none",
  margin: "1px auto 0",
  paddingLeft: 0,
  paddingRight: 0,
  [theme.breakpoints.down("md")]: {
    width: "100%",
    paddingLeft: 16,
    paddingRight: 16,
    marginTop: 40,
  },
  [theme.breakpoints.down("sm")]: {
    paddingTop: 12,
  },
}));

export const HomeRow = styled(Grid)(({ theme }) => ({
  alignItems: "center",
  justifyContent: "space-between",
  gap: 40,
  flexWrap: "nowrap",

  [theme.breakpoints.down("md")]: {
    gap: 40,
    justifyContent: "center",
  },

  // ✅ ONLY 600px–900px: keep 2-col balanced (no sudden squeeze)
  [theme.breakpoints.between("sm", "md")]: {
    justifyContent: "space-between",
    gap: 28,
  },

  [theme.breakpoints.down("sm")]: {
    flexWrap: "wrap",
    gap: 24,
    justifyContent: "center",
  },
}));

export const LeftCol = styled(Grid)(({ theme }) => ({
  width: 450,
  flex: "0 0 450px",
  display: "flex",
  flexDirection: "column",
  gap: 20,

  [theme.breakpoints.down("md")]: {
    width: 450,
    flex: "0 0 450px",
  },

  // ✅ ONLY 600px–900px: proportional scaling
  [theme.breakpoints.between("sm", "md")]: {
    width: "48%",
    flex: "0 0 48%",
    minWidth: 0,
  },

  [theme.breakpoints.down("sm")]: {
    width: "100%",
    flex: "0 0 100%",
    alignItems: "center",
    textAlign: "center",
    gap: 16,
  },
}));

export const RightCol = styled(Grid)(({ theme }) => ({
  width: 680,
  flex: "0 0 680px",
  display: "flex",
  justifyContent: "flex-end",

  [theme.breakpoints.down("md")]: {
    width: "auto",
    flex: "1 1 auto",
    justifyContent: "center",
  },

  // ✅ ONLY 600px–900px: proportional scaling
  [theme.breakpoints.between("sm", "md")]: {
    width: "52%",
    flex: "0 0 52%",
    minWidth: 0,
    justifyContent: "flex-end",
  },

  [theme.breakpoints.down("sm")]: {
    width: "100%",
    flex: "0 0 100%",
    justifyContent: "center",
  },
}));

export const HomeTitle = styled("h1")(({ theme }) => ({
  width: 450,
  margin: 0,
  fontFamily: "Heebo, sans-serif",
  fontWeight: 700,
  fontSize: 40,
  lineHeight: "55px",
  color: "#1D3557",

  [theme.breakpoints.down("md")]: {
    width: 450,
    fontSize: 40,
    lineHeight: "55px",
  },

  // ✅ ONLY 600px–900px: stop fixed width from compressing layout
  [theme.breakpoints.between("sm", "md")]: {
    width: "100%",
  },

  [theme.breakpoints.down("sm")]: {
    width: "100%",
    fontSize: 28,
    lineHeight: "38px",
  },
}));

export const HomeSub = styled("p")(({ theme }) => ({
  width: 487.018,
  margin: 0,
  fontFamily: "Heebo, sans-serif",
  fontWeight: 500,
  fontSize: 18,
  lineHeight: "30px",
  color: "#1F1F1F",
  opacity: 0.7,

  [theme.breakpoints.down("md")]: {
    width: 487,
    fontSize: 18,
    lineHeight: "30px",
  },

  // ✅ ONLY 600px–900px
  [theme.breakpoints.between("sm", "md")]: {
    width: "100%",
  },

  [theme.breakpoints.down("sm")]: {
    width: "100%",
    maxWidth: 380,
    fontSize: 12,
    lineHeight: "24px",
  },
}));

export const BtnRow = styled("div")(({ theme }) => ({
  display: "flex",
  gap: 16,
  alignItems: "center",
  [theme.breakpoints.down("sm")]: {
    flexWrap: "wrap",
    gap: 10,
    marginTop: 8,
  },
}));

export const PrimaryBtn = styled(Button)(({ theme }) => ({
  width: 210,
  height: 50,
  borderRadius: 8,
  textTransform: "capitalize",
  fontFamily: "Heebo, sans-serif",
  fontWeight: 600,
  fontSize: 18,
  lineHeight: 1,
  letterSpacing: 0,
  backgroundColor: "#1D3557",
  color: "#FFFFFF",
  boxShadow: "none",
  "&:hover": { backgroundColor: "#162846", boxShadow: "none" },

  [theme.breakpoints.down("md")]: {
    width: 210,
    height: 50,
    fontSize: 18,
  },

  [theme.breakpoints.down("sm")]: {
    width: 150,
    height: 36,
    fontSize: 12,
    whiteSpace: "nowrap",
    paddingInline: 14,
    borderRadius: 8,
  },
}));

export const GhostBtn = styled(Button)(({ theme }) => ({
  width: 210,
  height: 50,
  borderRadius: 8,
  textTransform: "none",
  fontFamily: "Heebo, sans-serif",
  fontWeight: 600,
  fontSize: 18,
  lineHeight: 1,
  letterSpacing: 0,
  backgroundColor: "#FFFFFF",
  color: "#1D3557",
  borderWidth: 2,
  borderStyle: "solid",
  borderColor: "#1D3557",
  boxShadow: "none",
  "&:hover": { backgroundColor: "#EFF3F8", boxShadow: "none" },

  [theme.breakpoints.down("md")]: {
    width: 210,
    height: 50,
    fontSize: 18,
  },

  [theme.breakpoints.down("sm")]: {
    width: 150,
    height: 36,
    fontSize: 12,
    whiteSpace: "nowrap",
    paddingInline: 14,
    borderRadius: 8,
  },
}));

export const LaptopImg = styled(Image)(({ theme }) => ({
  width: "800px",
  height: "auto",
  marginTop: 10,
  marginRight: "-80px",
  objectFit: "contain",

  [theme.breakpoints.down("md")]: {
    width: "100%",
    maxWidth: "680px",
    marginLeft: "auto",
    marginRight: "auto",
    display: "block",
  },

  // ✅ ONLY 600px–900px: prevent sudden shrink (remove cap + negative margin)
  [theme.breakpoints.between("sm", "md")]: {
    width: "100%",
    maxWidth: "100%",
    marginRight: 0,
    marginLeft: 0,
    display: "block",
  },

  [theme.breakpoints.down("sm")]: {
    width: "100%",
    maxWidth: 390,
    marginTop: 10,
    marginLeft: "auto",
    marginRight: "auto",
    display: "block",
  },
}));

export const WorksWrap = styled(Container)(({ theme }) => ({
  width: 1280,
  maxWidth: "none",
  margin: "80px auto 0",
  paddingLeft: 0,
  paddingRight: 0,
  [theme.breakpoints.down("md")]: {
    width: "100%",
    paddingLeft: 16,
    paddingRight: 16,
    marginTop: 60,
  },
  [theme.breakpoints.down("sm")]: {
    width: "100%",
    paddingLeft: 16,
    paddingRight: 16,
    marginTop: 40,
  },
}));

export const WorksTitle = styled("h2")(({ theme }) => ({
  margin: "0 0 24px",
  textAlign: "center",
  fontFamily: "Heebo, sans-serif",
  fontWeight: 700,
  fontSize: 32,
  lineHeight: 1.25,
  color: "#1D3557",
  [theme.breakpoints.down("sm")]: {
    fontSize: 22,
    marginBottom: 16,
    marginTop: 40,
  },
}));

export const WorksRow = styled(Grid)(({ theme }) => ({
  justifyContent: "space-between",
  alignItems: "stretch",
  gap: 30,
  flexWrap: "nowrap",
  marginTop: 35,
  [theme.breakpoints.down("md")]: {
    flexWrap: "wrap",
    gap: 20,
    justifyContent: "center",
    marginTop: 0,
  },
  [theme.breakpoints.down("sm")]: {
    flexWrap: "wrap",
    gap: 16,
    margin: "25px 20px auto",
    justifyContent: "center",
    marginTop: 0,
  },
}));

export const WorkCol = styled(Grid)(({ theme }) => ({
  width: 380,
  flex: "0 0 380px",
  display: "flex",
  [theme.breakpoints.down("md")]: {
    width: "100%",
    flex: "0 0 90%",
  },
  [theme.breakpoints.down("sm")]: {
    width: "100%",
    flex: "0 0 90%",
  },
}));

export const WorkCard = styled("div")(({ theme }) => ({
  width: "100%",
  background: "#FFFFFF",
  border: "1px solid #E7EDF5",
  borderRadius: 10,
  padding: "50px 10px 40px 10px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: 15,
  [theme.breakpoints.down("md")]: {
    padding: "40px 20px 35px",
    gap: 12,
  },
  [theme.breakpoints.down("sm")]: {
    padding: "30px 12px",
    gap: 10,
  },
}));

export const WorkIconBox = styled("div")(({ theme }) => ({
  width: 70,
  height: 70,
  borderRadius: 10,
  background: "#F9F8F7",
  display: "grid",
  placeItems: "center",
  [theme.breakpoints.down("sm")]: {
    width: 62,
    height: 62,
    margin: "4px 0 15px",
  },
}));

export const IconApartment = styled(ApartmentIcon)({
  fontSize: 42,
  color: "#0C8CA3",
});
export const IconGroups = styled(Groups2Icon)({
  fontSize: 42,
  color: "#0C8CA3",
});
export const IconVerified = styled(VerifiedIcon)({
  fontSize: 42,
  color: "#0C8CA3",
});

export const WorkHead = styled("h3")(({ theme }) => ({
  margin: "6px 0 4px",
  fontFamily: "Heebo, sans-serif",
  fontWeight: 700,
  fontSize: 24,
  lineHeight: "100%",
  textAlign: "center",
  color: "#1D3557",
  [theme.breakpoints.down("sm")]: {
    fontSize: 18,
    margin: "8px 0 6px",
  },
}));

export const WorkText = styled("p")(({ theme }) => ({
  margin: 0,
  width: 380,
  fontFamily: "Heebo, sans-serif",
  fontWeight: 500,
  fontSize: 16,
  lineHeight: "30px",
  textAlign: "center",
  color: "#1F1F1F",
  opacity: 0.6,
  [theme.breakpoints.down("md")]: {
    width: "100%",
  },
  [theme.breakpoints.down("sm")]: {
    maxWidth: 260,
    fontSize: 14,
    lineHeight: "22px",
    marginInline: "auto",
  },
}));

export const ForWrap = styled(Container)(({ theme }) => ({
  width: 1280,
  maxWidth: "none",
  margin: "80px auto 0",
  paddingLeft: 0,
  paddingRight: 0,
  [theme.breakpoints.down("md")]: {
    width: "100%",
    paddingLeft: 16,
    paddingRight: 16,
    marginTop: 48,
  },
}));

export const ForTitle = styled("h2")(({ theme }) => ({
  margin: "0 0 24px",
  textAlign: "center",
  fontFamily: "Heebo, sans-serif",
  fontWeight: 700,
  fontSize: 32,
  lineHeight: 1.25,
  color: "#1D3557",
  [theme.breakpoints.down("sm")]: {
    fontSize: 22,
    marginBottom: 16,
    marginTop: 40,
  },
}));

export const WorkIconImg = styled(Image)(({ theme }) => ({
  width: 42,
  height: 42,
  objectFit: "contain",
  display: "block",
  [theme.breakpoints.down("sm")]: {
    width: 36,
    height: 36,
  },
}));

export const IconGppGood = styled(GppGoodIcon)({
  fontSize: 42,
  color: "#0C8CA3",
});

export const BrMobile = styled("br")(({ theme }) => ({
  display: "none",
  [theme.breakpoints.down("sm")]: { display: "initial" },
}));

export const BrDesktop = styled("br")(({ theme }) => ({
  display: "initial",
  [theme.breakpoints.down("sm")]: { display: "none" },
}));
