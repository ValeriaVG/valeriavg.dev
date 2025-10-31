import { Meta } from "core/meta";
import { css } from "hono/css";

export default function Resume() {
    return (
        <main class={styles.main}>
            <Meta
                title="Valeria Viana Gusmao - Senior Fullstack Engineering Leader"
                description="Engineering leader with 17+ years of experience."
            />

            {/* Header */}
            <section class={styles.header}>
                <div class={styles.headerContent}>
                    <h1 class={styles.name}>Valeria Viana Gusmao</h1>
                    <p class={styles.title}>Senior Fullstack Engineering Leader</p>
                    <div class={styles.contact}>
                        <span>Stockholm, Sweden</span>
                        <span class={styles.separator}>•</span>
                        <a href="mailto:mail@valeriavg.dev">mail@valeriavg.dev</a>

                    </div>
                </div>
            </section>

            {/* Summary */}
            <section class={styles.section}>
                <p class={styles.summary}>
                    Engineering leader with 17+ years of hands-on experience building and scaling high-performing teams.
                    Specialized in transforming technical organizations through strategic hiring, modern architecture,
                    and engineering excellence.
                </p>
            </section>

            {/* Current Role */}
            <section class={styles.section}>
                <h2 class={styles.sectionTitle}>Current Role</h2>

                <div class={styles.role}>
                    <div class={styles.roleHeader}>
                        <h3 class={styles.roleTitle}>Web Chapter Lead</h3>
                        <span class={styles.rolePeriod}>2022 - Present</span>
                    </div>
                    <div class={styles.company}>Strawberry (formerly Nordic Choice Hotels) • Stockholm</div>

                    <div class={styles.roleDescription}>
                        <p>
                            Hired to support Nordic Choice Hotels' rebranding initiative and establish a world-class web development capability.
                            Built and lead a high-performing team that operates with startup agility within a large organization.
                        </p>

                        <div class={styles.achievements}>
                            <div class={styles.achievement}>
                                <strong>Team Building & Leadership:</strong> Scaled team from 1 to 14+ engineers across 6 cross-functional teams.
                                Established hiring processes, mentorship and internship programs, and career development frameworks that attract and retain top talent.
                            </div>

                            <div class={styles.achievement}>
                                <strong>Technical Architecture:</strong> Built and maintain cutting-edge web platform serving millions of users
                                and thousands of pages. Implemented modern architecture using Fastly edge computing, serverless microservices,
                                and intelligent caching strategies as well as custom islands architecture for optimal performance.
                            </div>

                            <div class={styles.achievement}>
                                <strong>Cross-Functional Collaboration:</strong> Lead engineering initiatives across multiple product teams,
                                balancing stakeholder needs with technical excellence. Created processes that enable autonomous teams while
                                maintaining architectural coherence.
                            </div>

                            <div class={styles.achievement}>
                                <strong>Organizational Impact:</strong>
                                Established chapter as the go-to team for complex technical challenges and strategic initiatives.
                            </div>
                        </div>
                    </div>
                </div>
            </section>



            {/* Previous Experience Highlights */}
            <section class={styles.section}>
                <h2 class={styles.sectionTitle}>Highlights</h2>
                <div class={styles.experience}>
                    <p>
                        <strong>17+ years</strong> building web & mobile applications and leading technical teams across diverse domains
                    </p>
                    <p>
                        <strong>Full-stack expertise</strong> from frontend architecture to backend systems and infrastructure
                    </p>
                    <p>
                        <strong>Open source contributor</strong> and technical writer sharing knowledge with the developer community
                    </p>
                </div>
            </section>

            {/* Education */}
            <section class={styles.section}>
                <h2 class={styles.sectionTitle}>Education</h2>
                <div class={styles.education}>
                    <div class={styles.degree}>Moscow State University of Instrument Engineering and Computer Sciences</div>
                    <div class={styles.period}>2003 - 2009</div>
                </div>
            </section>


        </main>
    );
}

const styles = {
    main: css`
    padding: 2rem 1.5rem 3rem;
    max-width: 48rem;

    @media (max-width: 640px) {
      padding: 1.5rem 1rem 2rem;
    }

    @media print {
      padding: 0;
      max-width: 100%;
    }
  `,
    header: css`
    margin-bottom: 2.5rem;
    padding-bottom: 2rem;
    border-bottom: 2px solid #1a1a1a;

    @media print {
      margin-bottom: 1.5rem;
      padding-bottom: 1rem;
    }
  `,
    headerContent: css`
    text-align: center;
  `,
    name: css`
    font-size: 2.5rem;
    font-weight: 600;
    margin: 0 0 0.5rem;
    letter-spacing: -0.02em;

    @media (max-width: 640px) {
      font-size: 2rem;
    }

    @media print {
      font-size: 2rem;
    }
  `,
    title: css`
    font-size: 1.25rem;
    margin: 0 0 1rem;
    opacity: 0.75;
    font-weight: 500;

    @media (max-width: 640px) {
      font-size: 1.125rem;
    }
  `,
    contact: css`
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 0.75rem;
    flex-wrap: wrap;
    font-size: 0.9375rem;
    color: #1a1a1a;

    a {
      text-decoration: none;
      opacity: 0.75;
      transition: opacity 0.2s ease;

      &:hover {
        opacity: 1;
        text-decoration: underline;
      }
    }

    @media print {
      a {
        color: #1a1a1a;
      }
    }
  `,
    separator: css`
    opacity: 0.3;

    @media (max-width: 640px) {
      display: none;
    }
  `,
    section: css`
    margin-bottom: 2.5rem;

    @media print {
      margin-bottom: 1.5rem;
      page-break-inside: avoid;
    }
  `,
    summary: css`
    font-size: 1.125rem;
    line-height: 1.8;
    margin: 0;
    opacity: 0.85;

    @media (max-width: 640px) {
      font-size: 1.0625rem;
    }
  `,
    sectionTitle: css`
    font-size: 0.875rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    margin: 0 0 1.25rem;
    opacity: 0.6;

    @media print {
      margin-bottom: 0.75rem;
    }
  `,
    role: css`
    margin-bottom: 2rem;
  `,
    roleHeader: css`
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-bottom: 0.25rem;
    gap: 1rem;

    @media (max-width: 640px) {
      flex-direction: column;
      gap: 0.25rem;
    }
  `,
    roleTitle: css`
    font-size: 1.5rem;
    font-weight: 600;
    margin: 0;
    letter-spacing: -0.01em;

    @media (max-width: 640px) {
      font-size: 1.375rem;
    }
  `,
    rolePeriod: css`
    font-size: 1rem;
    opacity: 0.6;
    font-weight: 500;
    white-space: nowrap;
  `,
    company: css`
    font-size: 1.125rem;
    margin-bottom: 1rem;
    opacity: 0.75;
  `,
    roleDescription: css`
    p {
      font-size: 1.0625rem;
      line-height: 1.7;
      margin: 0 0 1.5rem;
      opacity: 0.85;
    }
  `,
    achievements: css`
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
  `,
    achievement: css`
    font-size: 1rem;
    line-height: 1.7;
    opacity: 0.85;

    strong {
      display: block;
      margin-bottom: 0.25rem;
      font-weight: 600;
      opacity: 1;
    }
  `,
    expertiseGrid: css`
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 2rem 1.5rem;

    @media (max-width: 640px) {
      grid-template-columns: 1fr;
      gap: 1.5rem;
    }

    @media print {
      gap: 1rem;
    }
  `,
    expertiseItem: css`
    padding: 0;
  `,
    expertiseTitle: css`
    font-size: 1.125rem;
    font-weight: 600;
    margin: 0 0 0.5rem;
    letter-spacing: -0.01em;
  `,
    experience: css`
    display: flex;
    flex-direction: column;
    gap: 0.75rem;

    p {
      font-size: 1.0625rem;
      line-height: 1.7;
      margin: 0;
      opacity: 0.85;
    }
  `,
    education: css`
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 1rem;

    @media (max-width: 640px) {
      flex-direction: column;
      gap: 0.25rem;
    }
  `,
    degree: css`
    font-size: 1.0625rem;
    font-weight: 500;
  `,
    period: css`
    font-size: 1rem;
    opacity: 0.6;
  `,
    services: css`
    display: flex;
    flex-direction: column;
    gap: 1rem;
  `,
    service: css`
    font-size: 1.0625rem;
    line-height: 1.7;
    opacity: 0.85;

    strong {
      font-weight: 600;
      opacity: 1;
    }
  `,
    cta: css`
    margin-top: 3rem;
    padding: 2rem;
    text-align: center;
    border-top: 1px solid #e5e5e5;
    border-bottom: 1px solid #e5e5e5;

    p {
      font-size: 1.125rem;
      line-height: 1.7;
      margin: 0 0 1.5rem;
      opacity: 0.85;
    }

    @media print {
      display: none;
    }
  `,
    ctaButton: css`
    display: inline-block;
    padding: 0.875rem 1.75rem;
    background: #1a1a1a;
    color: #fff;
    text-decoration: none;
    border-radius: 0.375rem;
    font-weight: 500;
    transition: all 0.2s ease;
    opacity: 1;
    font-size: 1rem;

    &:hover {
      opacity: 0.9;
      transform: translateY(-1px);
    }
  `,
};
