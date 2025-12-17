"use client";

import QuestionMarkRoundedIcon from "@mui/icons-material/QuestionMarkRounded";
import { SupportWrap, SupportRow, LaneCol, SupTop, SupTitle, SupSub, FaqWrap, FaqCard, FaqItem, IconBox, QTitle, QText, ContactWrap, ContactTitle, ContactEmailLine, ContactEmail, } from "../components/Support.styles";
import {  BrDesktop } from "../components/About.styles";

export default function SupportPage() {
  return (
    <SupportWrap>
      <SupportRow container>
        <LaneCol>
          <SupTop>
            <SupTitle>Need Help?</SupTitle>
            <SupSub>
              We’re here to make your experience with Zenoff smooth and
              successful. Find quick <BrDesktop />
              answers or contact us below.
            </SupSub>
          </SupTop>

          <FaqWrap>
            <FaqCard>
              <FaqItem container>
                <IconBox>
                  <QuestionMarkRoundedIcon fontSize="large" />
                </IconBox>
                <div>
                  <QTitle>How do I approve a leave request?</QTitle>
                  <QText>
                    If you’re a department head or owner, go to the
                    “Pending Leaves” section and click <BrDesktop />
                    Approve or Reject.
                  </QText>
                </div>
              </FaqItem>

              <FaqItem container>
                <IconBox>
                  <QuestionMarkRoundedIcon fontSize="large" />
                </IconBox>
                <div>
                  <QTitle>Can I change my email address?</QTitle>
                  <QText>
                    No. For security reasons, email addresses are locked
                    once registered.
                  </QText>
                </div>
              </FaqItem>

              <FaqItem container>
                <IconBox>
                  <QuestionMarkRoundedIcon fontSize="large" />
                </IconBox>
                <div>
                  <QTitle>Who can see company-wide leaves?</QTitle>
                  <QText>
                    All users can see approved leaves for coordination
                    purposes, but pending/rejected <BrDesktop />
                    are visible to managers only.
                  </QText>
                </div>
              </FaqItem>
            </FaqCard>
          </FaqWrap>

          <ContactWrap>
            <ContactTitle>Contact Support</ContactTitle>
            <ContactEmailLine>
              Email us at{" "}
              <ContactEmail href="mailto:hello@zenoff.io">
                hello@zenoff.io
              </ContactEmail>
            </ContactEmailLine>
          </ContactWrap>
        </LaneCol>
      </SupportRow>
    </SupportWrap>
  );
}