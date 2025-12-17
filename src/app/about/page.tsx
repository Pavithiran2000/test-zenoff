"use client";
import { AboutBody, AboutCard, AboutTitle, AboutWrap, BrMobile, BrDesktop, MissionTitle,  MissionText, MissionWrap, ValuesWrap, ValuesTitle, ValuesRow, ValueCol, ValueCard, ValueHead, ValueText,} from "../components/About.styles";

export default function AboutPage() {
  return (
    <AboutWrap>
      <AboutCard>
        <AboutTitle>About Zenoff</AboutTitle>

        <AboutBody>
          Zenoff is a modern leave management solution designed to <BrMobile />simplify and
          streamline how companies manage time-off <BrMobile />requests. Built <BrDesktop /> for efficiency,
          transparency, and ease of use,<BrMobile /> Zenoff empowers company owners, department heads, and <BrMobile />
          employees to handle leave <BrDesktop />requests effortlessly.
        </AboutBody>

        <AboutBody>
          <BrDesktop />
          Whether you’re running a small team or a large organization,<BrMobile /> Zenoff helps you manage leave types, track employee absences,<BrMobile /> and keep <BrDesktop />your operations running smoothly — all in one <BrMobile />centralized system.
        </AboutBody>

        <MissionWrap>
          <MissionTitle>Our Mission</MissionTitle>

          <MissionText>
            To help companies promote healthier work cultures by making <BrMobile />leave management simple, transparent, and
            employee-friendly.
          </MissionText>
        </MissionWrap>

        <ValuesWrap>
          <ValuesTitle>Our Values</ValuesTitle>

          <ValuesRow container>
            <ValueCol>
              <ValueCard>
                <ValueHead>Clarity</ValueHead>
                <ValueText>
                  We believe in providing tools that bring clear <BrDesktop /><BrMobile /> communication and
                  leave visibility to everyone in <BrMobile />the <BrDesktop />team.
                </ValueText>
              </ValueCard>
            </ValueCol>

            <ValueCol>
              <ValueCard>
                <ValueHead>Trust</ValueHead>
                <ValueText>
                  We ensure secure, role-based access and keep your<BrDesktop /> <BrMobile />organizational
                  data safe and confidential.
                </ValueText>
              </ValueCard>
            </ValueCol>

            <ValueCol>
              <ValueCard>
                <ValueHead>Empowerment</ValueHead>
                <ValueText>
                  From company owners to junior staff, Zenoff <BrDesktop /> <BrMobile />empowers every
                  stakeholder to take ownership of <BrDesktop /> <BrMobile />their time.
                </ValueText>
              </ValueCard>
            </ValueCol>
          </ValuesRow>
        </ValuesWrap>
      </AboutCard>
    </AboutWrap>
  );
}
