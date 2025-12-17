"use client";

import { PrivacyWrap, TitleRow, PageTitle, BodyRow, Section, SectionHead, SectionText, Bullets, MailLink, EmailLead, ListLead, ListTail, numBox } from "../components/Privacy.styles";
import { BrMobile, BrDesktop } from "../components/About.styles";


export default function PrivacyPage() {
  return (
    <PrivacyWrap>
      <TitleRow container>
        <PageTitle>Privacy Policy</PageTitle>
      </TitleRow>

      <BodyRow container>
        <Section>
          <SectionHead>
            <span style={numBox}>1.</span> Overview
          </SectionHead>
          <SectionText>
            Zenoff is committed to protecting your privacy and data. This<BrMobile /> policy outlines how we collect, use, and safeguard your personal <BrMobile />and<BrDesktop /> company-related information.
          </SectionText>
        </Section>

        <Section>
          <SectionHead>
            <span style={numBox}>2.</span> Soft Launch &amp; Future Pricing
          </SectionHead>
          <SectionText>
            We are currently offering Zenoff as part of a soft launch, free of<BrMobile /> charge.<BrMobile /> <BrDesktop />
            Before introducing any pricing plans, we will provide prior notice<BrMobile /> to all users and allow you to accept the updated terms and <BrMobile />continue<BrDesktop /> using the application under the selected plan.
          </SectionText>
        </Section>

        <Section>
          <SectionHead>
            <span style={numBox}>3.</span> Information We Collect
          </SectionHead>
          <Bullets>
            <li>Company Information</li>
            <li>User Information</li>
            <li>Leave Data</li>
          </Bullets>
        </Section>

        <Section>
          <SectionHead>
            <span style={numBox}>4.</span> How We Use Your Information
          </SectionHead>
          <Bullets>
            <li>To manage leave requests and approvals within your <BrMobile />organization.</li>
            <li>To generate reports for HR and compliance purposes.</li>
            <li>To improve our services and provide support.</li>
          </Bullets>
        </Section>

        <Section>
          <SectionHead>
            <span style={numBox}>5.</span> Data Access and Sharing
          </SectionHead>
          <Bullets>
            <li>Your data is accessible only to your company’s designated <BrMobile />users based on roles. </li>
            <li>We do not sell, share, or disclose your data to third parties <BrMobile />unless legally required.</li>
          </Bullets>
        </Section>

        <Section>
          <SectionHead>
            <span style={numBox}>6.</span> Data Storage and Security
          </SectionHead>
          <Bullets>
            <li>All data is stored on secure servers with access controls.</li>
            <li>We follow industry-standard encryption and data protection <BrMobile />practices.</li>
          </Bullets>
        </Section>

        <Section>
          <SectionHead>
            <span style={numBox}>7.</span> Cookies &amp; Analytics
          </SectionHead>
          <SectionText>
            Zenoff may use cookies to improve user experience and monitor<BrMobile /> platform usage for performance and security enhancements.
          </SectionText>
        </Section>

        <Section>
          <SectionHead>
            <span style={numBox}>8.</span> Account Control
          </SectionHead>
          <ListLead>Users can:</ListLead>
          <Bullets>
            <li>View and edit their own profile (excluding email).</li>
            <li>Cancel pending leave requests before approva</li>
          </Bullets>
          <ListTail>
            Only company owners can manage users and delete accounts, <BrMobile />subject to verification.
          </ListTail>
        </Section>

        <Section>
          <SectionHead>
            <span style={numBox}>9.</span> Data Retention
          </SectionHead>
          <SectionText>
            Leave records and user data are retained for as long as the<BrMobile /> company account is active or as required by law.
          </SectionText>
        </Section>

        <Section>
          <SectionHead>
            <span style={numBox}>10.</span> Your Rights
          </SectionHead>
          <ListLead>You have the right to:</ListLead>
          <Bullets>
            <li>Request access to your data</li>
            <li>Request correction of incorrect data</li>
            <li>Request account deletion via your company ad</li>
          </Bullets>
        </Section>

        <Section>
          <SectionHead>
            <span style={numBox}>11.</span> Contact Us
          </SectionHead>
          <SectionText>
            <EmailLead>For privacy-related inquiries, please email: <BrDesktop /><BrMobile /> </EmailLead>
            <MailLink href="mailto:hello@zenoff.io">hello@zenoff.io</MailLink>
          </SectionText>
        </Section>
      </BodyRow>
    </PrivacyWrap>
  );
}
