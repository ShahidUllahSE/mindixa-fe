import Link from "next/link";
import type { ReactNode } from "react";
import Nav from "./Nav";
import SiteFooter from "./SiteFooter";

type LegalShellProps = {
  title: string;
  description: string;
  children?: ReactNode;
};

export default function LegalShell({ title, description, children }: LegalShellProps) {
  return (
    <>
      <div className="legal-top top">
        <div className="wrap">
          <Nav />
        </div>
      </div>
      <main className="legal-page">
        <div className="wrap">
          <h1 className="rv in">{title}</h1>
          <p className="lead-legal rv in d1">{description}</p>
          <div className="prose rv in d2">{children}</div>
          <p className="rv in d2" style={{ marginTop: 32 }}>
            <Link className="btn" href="/">
              Back to home
            </Link>
          </p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}