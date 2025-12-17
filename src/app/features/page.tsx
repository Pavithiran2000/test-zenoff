"use client";

import {
  TopWrap, Title, Sub, Cta, GridWrap, Cards, Col, Card, CardHead, CardText, ColFull} from "../components/Features.styles"
import { BrMobile, BrDesktop} from "../components/About.styles";

export default function FeaturesPage() {
  return (
    <>
      <TopWrap>
        <Title>Features That Power Your Team</Title>

        <Sub>
          Zenoff provides everything your company needs to manage <BrMobile />employee <BrDesktop />leaves effectively and transparently.
        </Sub>

        <a
          href="https://zenoff.app"
          target="_blank"
          rel="noopener noreferrer"
          style={{ textDecoration: "none" }}
        >
          <Cta variant="contained">Get Started Free</Cta>
        </a>
      </TopWrap>

      <GridWrap>
        <Cards container>
          <Col>
            <Card>
              <CardHead>Leave Request &amp; Approval</CardHead>
              <CardText>
                Employees can apply for leave, and department <BrDesktop /> <BrMobile />heads or company owners can approve or reject <BrDesktop /><BrMobile />them in a click.
              </CardText>
            </Card>
          </Col>

          <Col>
            <Card>
              <CardHead>Role-Based Access</CardHead>
              <CardText>
                Access is controlled based on user role: company <BrDesktop /><BrMobile />owner, department head, or employee.
              </CardText>
            </Card>
          </Col>

          <Col>
            <Card>
              <CardHead>Company Domain Validation</CardHead>
              <CardText>
                Only verified company email domains can be used <BrMobile />to <BrDesktop />register and create company accounts.
              </CardText>
            </Card>
          </Col>

          <Col>
            <Card>
              <CardHead>Email Notifications</CardHead>
              <CardText>
                Keep everyone informed with automated emails on <BrDesktop /><BrMobile />submission, approval, and rejection.
              </CardText>
            </Card>
          </Col>

          <Col>
            <Card>
              <CardHead>Centralized Leave Dashboard</CardHead>
              <CardText>
                Get a complete view of company-wide approved <BrDesktop /><BrMobile />leaves for better planning and transparency.
              </CardText>
            </Card>
          </Col>

          <Col>
            <Card>
              <CardHead>Custom Leave Types</CardHead>
              <CardText>
                Set your own leave categories, rules, and policies <BrDesktop /><BrMobile />based on your company’s structure.
              </CardText>
            </Card>
          </Col>

          <ColFull>
            <Card>
              <CardHead>Leave Reports (NEW)</CardHead>
              <CardText>
                Admins can generate and download leave reports <BrMobile />by <BrDesktop />selecting a specific employee or viewing all <BrMobile /><BrDesktop />employees for a selected month — ideal for HR <BrMobile /><BrDesktop />analysis and internal audits.
              </CardText>
            </Card>
          </ColFull>
        </Cards>
      </GridWrap>
    </>
  );
}
