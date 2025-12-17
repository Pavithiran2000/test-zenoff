"use client";

import * as React from "react";
import { IconGppGood } from "./components/Home.styles";

import {
  HomeWrap,
  HomeRow,
  LeftCol,
  RightCol,
  HomeTitle,
  HomeSub,
  BtnRow,
  PrimaryBtn,
  GhostBtn,
  LaptopImg,
  WorksWrap,
  WorksTitle,
  WorksRow,
  WorkCol,
  WorkCard,
  WorkIconBox,
  IconVerified,
  WorkHead,
  WorkText,
  ForWrap,
  ForTitle,
  BrMobile,
  BrDesktop,
  WorkIconImg
} from "./components/Home.styles";

export default function Page() {
  return (
    <>
      <HomeWrap>
        <HomeRow container>
          <LeftCol>
            <HomeTitle>
              Manage Employee Leaves<BrMobile /> Seamlessly.
            </HomeTitle>

            <HomeSub>
              A powerful and simple leave management system for growing
              <BrMobile /> companies – from approvals to team coordination.
            </HomeSub>

            <BtnRow>
              <a
                href="https://zenoff.app"
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: "none" }}
              >
                <PrimaryBtn variant="contained">
                  Get Started Free
                </PrimaryBtn>
              </a>
              <a
                href="https://calendly.com/zenoff/30min"
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: "none" }}
              >
                <GhostBtn variant="outlined">
                  Book a Demo
                </GhostBtn>
              </a>
            </BtnRow>
          </LeftCol>

          <RightCol>
            <LaptopImg
              src="/images/products/zenoff-dashboard.png"
              alt="Zenoff dashboard"
              width={900}
              height={521}
              priority
            />
          </RightCol>
        </HomeRow>
      </HomeWrap>

      <WorksWrap>
        <WorksTitle>How Zenoff Works</WorksTitle>

        <WorksRow container>
          <WorkCol>
            <WorkCard>
              <WorkIconBox>
                <WorkIconImg src="/images/products/companySignUp.png" alt="Company Sign-Up" width={42} height={42} />
              </WorkIconBox>
              <WorkHead>Company Sign-Up</WorkHead>
                <WorkText>
                  Start with your company email and configure your
                  leave policies in minutes.
                </WorkText>
            </WorkCard>
          </WorkCol>

          <WorkCol>
            <WorkCard>
              <WorkIconBox>
                <WorkIconImg src="/images/products/AddTeams.png" alt="Add Teams & Departments" width={42} height={42} />
              </WorkIconBox>
              <WorkHead>Add Teams & Departments</WorkHead>
              <WorkText>
                Create departments, assign heads, and onboard employees easily.
              </WorkText>
            </WorkCard>
          </WorkCol>

          <WorkCol>
            <WorkCard>
              <WorkIconBox><IconVerified /></WorkIconBox>
              <WorkHead>Approve & Track Leaves</WorkHead>
              <WorkText>
                Manage requests, approve, and view leave history across the company.
              </WorkText>
            </WorkCard>
          </WorkCol>
        </WorksRow>
      </WorksWrap>

      <ForWrap sx={{ mb: 6 }}>
        <ForTitle>Who It{"'"}s For</ForTitle>

        <WorksRow container>
          <WorkCol>
            <WorkCard>
              <WorkIconBox>
                <WorkIconImg src="/images/products/companyOwners.png" alt="Company Owners" width={42} height={42} />
              </WorkIconBox>
              <WorkHead>Company Owners</WorkHead>
              <WorkText>Full control over policies, departments, and user approvals.</WorkText>
            </WorkCard>
          </WorkCol>

          <WorkCol>
            <WorkCard>
              <WorkIconBox>
                <IconGppGood />
              </WorkIconBox>
              <WorkHead>Super Admins</WorkHead>
              <WorkText>Owner-level access across the company, with <BrDesktop />restrictions on role assignments and <BrDesktop />self/owner edits.</WorkText>
            </WorkCard>
          </WorkCol>

          <WorkCol>
            <WorkCard>
              <WorkIconBox>
                <WorkIconImg src="/images/products/departmentHeads.png" alt="Department Heads" width={42} height={42} />
              </WorkIconBox>
              <WorkHead>Department Heads</WorkHead>
              <WorkText>
                Approve team leaves and monitor planning 
                efficiently.
              </WorkText>
            </WorkCard>
          </WorkCol>
        </WorksRow>

        <WorksRow container>
          <WorkCol></WorkCol> 
          <WorkCol>
            <WorkCard>
              <WorkIconBox>
                <WorkIconImg src="/images/products/employees.png" alt="Employees" width={42} height={42} />
              </WorkIconBox>
              <WorkHead>Employees</WorkHead>
              <WorkText>
                Submit, track, and cancel your own leave requests.
              </WorkText>
            </WorkCard>
          </WorkCol>
          <WorkCol></WorkCol>
        </WorksRow>
      </ForWrap>
    </>
  );
}
