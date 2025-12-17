"use client";

import { TermsWrap, TitleRow, PageTitle, BodyRow, Section, SectionHead, SectionText, Bullets, MailLink, EmailLead, ListLead, ListTail, numBox} from "../components/Terms.styles";
import { BrMobile, BrDesktop } from "../components/About.styles";

export default function TermsPage() {
  return (
    <TermsWrap>
      <TitleRow container>
        <PageTitle>Terms and Conditions</PageTitle>
      </TitleRow>

      <BodyRow container>
        <Section>
          <SectionHead>
            <span style={numBox}>1.</span> Acceptance of Terms
          </SectionHead>
          <SectionText>
            By signing up for an account on Zenoff, you agree to be bound by <BrMobile />these Terms and Conditions. If you do not accept these terms,<BrDesktop /> <BrMobile />please do not use the Zenoff platform.
          </SectionText>
        </Section>

        <Section>
          <SectionHead>
            <span style={numBox}>2.</span> Soft Launch &amp; Future Pricing
          </SectionHead>
          <SectionText>
            Zenoff is currently in its soft launch phase and is available free of <BrMobile />charge to early adopters.<BrDesktop /><BrMobile />
            We plan to introduce subscription-based pricing plans in the near future.<BrDesktop /><BrMobile />
            All existing users will be notified well in advance before any<BrMobile /> pricing is implemented. You will have the opportunity to review<BrMobile /> and accept <BrDesktop />the pricing plan before continuing to use Zenoff.
          </SectionText>
        </Section>

        <Section>
          <SectionHead>
            <span style={numBox}>3.</span> Account Eligibility
          </SectionHead>
          <Bullets>
            <li> Only authorized company representatives may create an<BrMobile /> account using a valid company domain email address. </li>
            <li> Public domain emails (e.g., Gmail, Yahoo) are not permitted<BrMobile /> for registration. </li>
            <li>You must provide accurate and complete information during<BrMobile /> sign-up.</li>
          </Bullets>
        </Section>

        <Section>
          <SectionHead>
            <span style={numBox}>4.</span> User Roles and Responsibilities
          </SectionHead>
          <ListLead>Zenoff supports three types of users:</ListLead>
          <Bullets>
            <li> Company Owner: Full administrative rights, including<BrMobile /> managing departments, users, leave types, and reports. </li>
            <li> Department Head: Manages leave requests within their<BrMobile /> assigned department. </li>
            <li> User: Can apply for and track their own leaves. </li>
          </Bullets>
          <ListTail>
            Each user agrees to use Zenoff only for legitimate and authorized <BrMobile />company purposes.
          </ListTail>
        </Section>

        <Section>
          <SectionHead>
            <span style={numBox}>5.</span> Leave Data and Records
          </SectionHead>
          <Bullets>
            <li> Leave requests and approvals are stored securely and are <BrMobile />visible based on role-level access. </li>
            <li> Company Owners and Department Heads are responsible for <BrMobile />reviewing leave requests promptly. </li>
          </Bullets>
        </Section>

        <Section>
          <SectionHead>
            <span style={numBox}>6.</span> Data Accuracy
          </SectionHead>
          <SectionText>
            Users are responsible for maintaining accurate personal profile <BrMobile />information (excluding email address which is fixed upon sign-<BrMobile />up).
          </SectionText>
        </Section>

        <Section>
          <SectionHead>
            <span style={numBox}>7.</span> Restrictions
          </SectionHead>
          <ListLead>You agree not to:</ListLead>
          <Bullets>
            <li>Attempt unauthorized access to Zenoff’s backend systems.</li>
            <li>Use Zenoff for illegal or unauthorized purposes.</li>
            <li>Disrupt or impair system performance or security.</li>
          </Bullets>
        </Section>

        <Section>
          <SectionHead>
            <span style={numBox}>8.</span> Account Termination
          </SectionHead>
          <ListLead>
            We reserve the right to suspend or terminate accounts that:
          </ListLead>
          <Bullets>
            <li>Violate these terms</li>
            <li>Submit false information</li>
            <li>Abuse the system or other users</li>
          </Bullets>
        </Section>

        <Section>
          <SectionHead>
            <span style={numBox}>9.</span> Modification of Terms
          </SectionHead>
          <SectionText>
            Zenoff may update these Terms and Conditions at any time.<BrMobile /> Continued use of the platform after updates constitutes<BrMobile /> acceptance of <BrDesktop />the revised terms.
          </SectionText>
        </Section>

        <Section>
          <SectionHead>
            <span style={numBox}>10.</span> Governing Law
          </SectionHead>
          <SectionText>
            These Terms shall be governed and interpreted in accordance <BrMobile />with the laws of the jurisdiction in which your company is <BrMobile />registered.
          </SectionText>
        </Section>

        <Section>
          <SectionHead>
            <span style={numBox}>11.</span> Contact Us
          </SectionHead>
          <SectionText>
            <EmailLead>
              For any queries related to these Terms, contact us at:<BrDesktop /><BrMobile />
            </EmailLead>
            <MailLink href="mailto:hello@zenoff.io">hello@zenoff.io</MailLink>
          </SectionText>
        </Section>
      </BodyRow>
    </TermsWrap>
  );
}
