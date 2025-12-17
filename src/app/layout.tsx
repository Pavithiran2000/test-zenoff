"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import CloseRounded from "@mui/icons-material/CloseRounded";

import {
  HeaderRoot,
  HeaderBar,
  LogoWrap,
  LogoImage,
  NavWrap,
  CtaButton,
  RightWrap,
  NavTabs,
  NavTab,
  BurgerBtn,
  MobileDrawer,
  DrawerTop,
  DrawerLogo,
  DrawerNav,
  DrawerLink,
  MenuIcon,
} from "./components/Header.styles";

import { FooterWrap, FooterInner, CopyrightNotice } from "./components/Footer.styles";
import { BrMobile } from "./components/About.styles";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const current = pathname || "/";
  const [open, setOpen] = React.useState(false);
  const year = new Date().getFullYear();

  return (
    <html lang="en">
      <head>
        <title>Zenoff - Manage Employee Leaves Seamlessly.</title>
        <meta
          name="description"
          content="A smart, hassle-free leave management solution built for growing teams — from quick approvals to seamless team coordination."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta charSet="utf-8" />
      </head>

      <body style={{ margin: 0 }}>
        <AppRouterCacheProvider>
          <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
            <HeaderRoot>
              <HeaderBar maxWidth="lg">
                <Grid container alignItems="center" justifyContent="space-between" wrap="nowrap">
                  <LogoWrap>
                    <Link href="/" aria-label="Zenoff home">
                      <LogoImage src="/images/logos/zenoff.png" alt="Zenoff" fill priority />
                    </Link>
                  </LogoWrap>

                  <RightWrap>
                    <NavWrap>
                      <NavTabs
                        value={["/", "/about", "/features", "/support"].includes(current) ? current : false}
                        onChange={() => {}}
                      >
                        <NavTab disableRipple label="Home" component={Link} href="/" value="/" />
                        <NavTab disableRipple label="About" component={Link} href="/about" value="/about" />
                        <NavTab disableRipple label="Features" component={Link} href="/features" value="/features" />
                        <NavTab disableRipple label="Support" component={Link} href="/support" value="/support" />
                      </NavTabs>
                    </NavWrap>

                    <a href="https://zenoff.app" target="_blank" rel="noopener noreferrer">
                      <CtaButton variant="contained">Get Started Free</CtaButton>
                    </a>

                    <BurgerBtn aria-label="Open menu" onClick={() => setOpen(true)}>
                      <MenuIcon />
                    </BurgerBtn>
                  </RightWrap>
                </Grid>
              </HeaderBar>
            </HeaderRoot>

            <main style={{ flex: 1 }}>{children}</main>

            <MobileDrawer
              anchor="right"
              variant="temporary"
              open={open}
              onClose={() => setOpen(false)}
              ModalProps={{ keepMounted: true }}
            >
              <DrawerTop>
                <DrawerLogo>
                  <Link href="/" onClick={() => setOpen(false)}>
                    <LogoImage src="/images/logos/zenoff.png" alt="Zenoff" fill />
                  </Link>
                </DrawerLogo>

                <IconButton aria-label="Close menu" onClick={() => setOpen(false)}>
                  <CloseRounded />
                </IconButton>
              </DrawerTop>

              <DrawerNav>
                <DrawerLink
                  as={Link}
                  href="/"
                  aria-current={current === "/" ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  Home
                </DrawerLink>

                <DrawerLink
                  as={Link}
                  href="/about"
                  aria-current={current === "/about" ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  About
                </DrawerLink>

                <DrawerLink
                  as={Link}
                  href="/features"
                  aria-current={current === "/features" ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  Features
                </DrawerLink>

                <DrawerLink
                  as={Link}
                  href="/support"
                  aria-current={current === "/support" ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  Support
                </DrawerLink>
              </DrawerNav>
            </MobileDrawer>

            <FooterWrap>
              <FooterInner>
                <CopyrightNotice>
                  &copy; {year} Zenoff. All rights reserved. <BrMobile />
                  <Link href="/terms"> Terms & Conditions</Link> | <Link href="/privacy"> Privacy Policy </Link>
                </CopyrightNotice>
              </FooterInner>
            </FooterWrap>
          </div>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
