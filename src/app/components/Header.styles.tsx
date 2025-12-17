import { styled } from "@mui/material/styles";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Tab, { type TabProps } from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Drawer from "@mui/material/Drawer";
import Image from "next/image";
import MenuRounded from "@mui/icons-material/MenuRounded";

export const HeaderRoot = styled("header")({});

export const HeaderBar = styled(Container)(({ theme }) => ({
  paddingTop: 12,
  paddingBottom: 12,
  [theme.breakpoints.down("md")]: { paddingTop: 10, paddingBottom: 10 },
}));

export const LogoWrap = styled("div")({
  position: "relative",
  width: 120,
  height: 36,
  flexShrink: 0,
});

export const LogoImage = styled(Image)({ objectFit: "contain" });

export const RightWrap = styled(Grid)(({ theme }) => ({
  marginLeft: "auto",
  display: "flex",
  alignItems: "center",
  gap: 70,
  [theme.breakpoints.down("sm")]: {
    gap: 15,
  },
}));

export const NavWrap = styled("nav")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: 50,
  [theme.breakpoints.down("md")]: {
    display: "none",
  },
}));

export const CtaButton = styled(Button)(({ theme }) => ({
  width: 180,
  height: 50,
  borderRadius: 8,
  backgroundColor: "#1D3557",
  color: "#fff",
  boxShadow: "none",
  textTransform: "none",
  fontWeight: 600,
  fontSize: 18,
  lineHeight: "26px",
  letterSpacing: 0,
  fontFamily: "Heebo, sans-serif",
  "&:hover": { backgroundColor: "#162846", boxShadow: "none" },

  [theme.breakpoints.down("md")]: {
    width: 150,
    height: 36,
    fontWeight: 600,
    fontSize: 12,
    whiteSpace: "nowrap",
    paddingInline: 14,
    borderRadius: 8,
  },

  [theme.breakpoints.down("sm")]: {
    width: 150,
    height: 36,
    fontWeight: 600,
    fontSize: 12,
    whiteSpace: "nowrap",
    paddingInline: 14,
    borderRadius: 8,
  },
}));

export const NavTabs = styled(Tabs)({
  minHeight: 26,
  "& .MuiTabs-indicator": { display: "none" },
  "& .MuiTabs-flexContainer": { gap: 50, alignItems: "center" },
});

export const NavTab = (styled(Tab)<TabProps>(({ theme }) => ({
  textTransform: "none",
  fontFamily: "Heebo, sans-serif",
  fontSize: 18,
  lineHeight: 1,
  letterSpacing: 0,
  minHeight: 26,
  height: 26,
  minWidth: 49,
  padding: 0,
  borderRadius: 0,
  backgroundColor: "transparent",
  color: "#666",
  fontWeight: 600,
  "&.Mui-selected": { color: "#1D3557", fontWeight: 700 },

  [theme.breakpoints.down("md")]: { display: "none" },
  [theme.breakpoints.down("sm")]: { display: "none" },
})) as unknown) as typeof Tab;

export const BurgerBtn = styled(IconButton)(({ theme }) => ({
  width: 36,
  height: 36,
  display: "none",
  [theme.breakpoints.down("md")]: {
    display: "inline-flex",
    color: "#1D3557",
  },
  [theme.breakpoints.down("sm")]: {
    display: "inline-flex",
    color: "#1D3557",
  },
}));

export const MobileDrawer = styled(Drawer)({
  "& .MuiPaper-root": {
    width: 290,
    height: "100vh",
    position: "fixed",
    right: 0,
    top: 0,
    padding: "20px 16px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
  },
});

export const DrawerTop = styled("div")({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
});

export const DrawerLogo = styled("div")({
  position: "relative",
  width: 125,
  height: 40,
});

export const DrawerNav = styled("nav")({
  display: "flex",
  flexDirection: "column",
  gap: 20,
  marginTop: 20,
});

export const DrawerLink = styled("a")({
  fontFamily: "Heebo, sans-serif",
  fontSize: 16,
  fontWeight: 600,
  color: "#666",
  textDecoration: "none",
  width: "fit-content",
  padding: "2px 0",
  borderRadius: 6,
  transition: "opacity 160ms ease, color 160ms ease",

  "&:hover": { opacity: 0.9 },

  "&[aria-current='page']": {
    color: "#1D3557",
    fontWeight: 700,
  },
});

export const MenuIcon = styled(MenuRounded)({
  color: "#1D3557",
  width: 27,
  height: 104,
  marginLeft: -20,
});
