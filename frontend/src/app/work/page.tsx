import Link from "next/link";
import Site from "@/app/neon/Site";

export const metadata = { title: "work" };
export default function Page() {
  return (
    <>
      <Site page="/work">
        <div className="intro">
          <small>01 / Portfolio</small>
          <h1>Work</h1>
          <p className="lead">
            I build full-stack applications and tools, from a searchable
            encyclopedia of cosmic objects to small programs written in Go.
          </p>
        </div>
        <div className="split experience">
          <div>
            <small>Experience</small>
            <h2>Haley Marketing</h2>
            <p>Full Stack Engineer</p>
          </div>
          <div>
            <ul>
              <li>
                Own development and production support for a legacy recruitment
                platform and its API layer, connecting{" "}
                <strong>~20 applicant tracking systems (ATS)</strong> and{" "}
                <strong>20+ job distribution and application partners</strong>.
                Maintain job and applicant data flows, configure servers, and
                resolve client issues.
              </li>
              <li>
                Restored <strong>181 client job boards</strong> in approximately{" "}
                <strong>12 hours</strong> after a DNS failure disrupted database
                connectivity by rerouting reads to a serverless origin without
                schema changes.
              </li>
              <li>
                Identified <strong>~$278K</strong> in contracted subsidiary
                billing missing from monthly recurring revenue (MRR) reports by
                building Align, a Rails and React data platform integrating 7+
                business systems via cached APIs.
              </li>
              <li>
                Fixed an Avionte ATS webhook defect that caused{" "}
                <strong>51% of job update events</strong> to fail, restoring job
                synchronization.
              </li>
              <li>
                Secured API credentials across all clients by migrating them to
                encrypted storage and configuring Go tooling on production
                servers.
              </li>
              <li>
                Cut deployment time by <strong>approximately 40%</strong> by
                replacing Docker-based Bitbucket CI/CD runners with Linux shell
                runners.
              </li>
              <li>
                Improved client-meeting data quality in Align by correcting
                account assignments and increasing meeting sentiment coverage{" "}
                <strong>from 40% to 100%</strong>.
              </li>
              <li>
                Automated routine engineering workflows using custom agent
                skills and Model Context Protocol (MCP) integrations.
              </li>
            </ul>
            <small>TypeScript · Go · React · Next.js · SQL</small>
          </div>
        </div>
        <div className="bar">
          <h2>Projects</h2>
          <Link href="https://github.com/alderon07">GitHub ↗</Link>
        </div>
        <Link className="row" href="https://cosmicindex.dev">
          <small>01</small>
          <strong>Cosmic Index</strong>
          <span>Next.js · Turso</span>
          <i>↗</i>
        </Link>
        <Link className="row" href="https://github.com/alderon07/kv">
          <small>02</small>
          <strong>kv</strong>
          <span>Go</span>
          <i>↗</i>
        </Link>
        <Link className="row" href="https://github.com/alderon07/al">
          <small>03</small>
          <strong>al</strong>
          <span>Go · Bubble Tea</span>
          <i>↗</i>
        </Link>
        <Link className="row" href="https://github.com/alderon07/godoit">
          <small>04</small>
          <strong>godoit</strong>
          <span>Go</span>
          <i>↗</i>
        </Link>
        <Link className="row" href="https://github.com/alderon07/log">
          <small>05</small>
          <strong>log</strong>
          <span>Go</span>
          <i>↗</i>
        </Link>
      </Site>
    </>
  );
}
