import { CompliancePage } from "@/components/compliance-page";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy | Klein Wealth Management, LLC",
  description:
    "How Klein Wealth Management collects, uses, shares and safeguards personal information from clients, former clients and visitors to this website.",
  path: "/privacy-policy",
});

const headingStyle =
  "border-t border-border pt-7 mt-8 font-serif text-[1.75rem] leading-tight tracking-[-0.025em] text-ink";

const linkStyle =
  "font-semibold whitespace-nowrap text-accent underline underline-offset-4 hover:text-ink";

// Same policy as the firm's PDF (KWM Administrative/Regulatory/Privacy Policy).
// Approved policy wording. Do not reword without a compliance review, and
// update the "Last updated" date with any change.
export default function PrivacyPolicyPage() {
  return (
    <CompliancePage
      current="/privacy-policy"
      title="Privacy Policy"
      intro="Information about how the firm handles client and website visitor information."
    >
      <JsonLd
        data={breadcrumbSchema([
          { name: "Privacy Policy", path: "/privacy-policy" },
        ])}
      />
      <div className="max-w-[850px] space-y-5 leading-relaxed">
        <p className="text-[13px] text-muted-foreground">
          Last updated December 23, 2026
        </p>
        <h2 className={headingStyle}>Your Privacy Matters</h2>
        <p className="border-l-2 border-gold pl-5 font-serif text-xl leading-snug text-ink">
          Klein Wealth Management, LLC considers the privacy of its clients to
          be of fundamental importance and has established a policy to maintain
          the confidentiality of the information you share with us.
        </p>
        <p>
          In providing investment management and financial planning services to
          you, we collect certain nonpublic personal information about you. Our
          policy is to keep this information confidential and strictly
          safeguarded, and to use or disclose it only as needed to provide
          services to you, or as permitted or required by law. This policy
          applies to current and former clients, and our obligations continue
          after our relationship ends.
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>We never sell.</strong> Your personal information is not
            sold to anyone, for any reason.
          </li>
          <li>
            <strong>No marketing sharing.</strong> We do not share your
            information with outside companies so they can market to you.
          </li>
          <li>
            <strong>Former clients too.</strong> These protections continue
            after you are no longer a client.
          </li>
        </ul>
        <h2 className={headingStyle}>Information We Collect</h2>
        <p>
          The personal information we collect helps us communicate with you and
          effectively address your financial needs. Depending on the services
          you receive, this may include:
        </p>
        <h3 className="font-semibold text-ink">Identity and Contact</h3>
        <ul className="list-disc space-y-2 pl-6">
          <li>Name, address, phone number, and email address</li>
          <li>Date of birth and Social Security number</li>
          <li>Beneficiary and trust information</li>
          <li>Employment information</li>
        </ul>
        <h3 className="font-semibold text-ink">Financial</h3>
        <ul className="list-disc space-y-2 pl-6">
          <li>Investment objectives, risk tolerance, and experience</li>
          <li>Income, assets, and other financial circumstances</li>
          <li>Account balances, account numbers, and transactions</li>
          <li>
            Bank account information used to fund or withdraw from your accounts
          </li>
        </ul>
        <p>
          <strong>Where it comes from.</strong> We collect this information from
          you on account applications, questionnaires, and other forms and
          conversations; from your transactions with us or others; and from
          third parties such as your custodian (for example, Charles Schwab),
          broker/dealers, and other companies that help provide services to you.
        </p>
        <h2 className={headingStyle}>How We Use and Share Information</h2>
        <p>
          All financial companies need to share client personal information to
          run their everyday business. We use information about you to provide
          our investment management and financial planning services. The table
          below shows when we may share it.
        </p>
        <table className="w-full border-collapse text-left text-[15px]">
          <thead className="bg-navy text-white">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">
                Reason we may share your information
              </th>
              <th scope="col" className="px-4 py-3 text-center font-semibold">
                Do we share?
              </th>
            </tr>
          </thead>
          <tbody>
            <tr className="border border-border bg-white">
              <td className="px-4 py-3">
                To carry out our services, such as opening and maintaining your
                accounts and processing transactions through your custodian,
                broker/dealers, and service providers that support our business
                (for example, technology, planning, and document signing
                platforms)
              </td>
              <td className="px-4 py-3 text-center font-semibold text-ink">
                Yes
              </td>
            </tr>
            <tr className="border border-border bg-white">
              <td className="px-4 py-3">
                With a third party investment manager, if you elect to engage
                one as described in your advisory agreement
              </td>
              <td className="px-4 py-3 text-center font-semibold text-ink">
                Yes
              </td>
            </tr>
            <tr className="border border-border bg-white">
              <td className="px-4 py-3">
                With your accountant, attorney, or other professionals at your
                direction or with your consent
              </td>
              <td className="px-4 py-3 text-center font-semibold text-ink">
                Yes
              </td>
            </tr>
            <tr className="border border-border bg-white">
              <td className="px-4 py-3">
                To comply with laws, regulatory examinations, subpoenas, or
                other legal process, or to protect against fraud
              </td>
              <td className="px-4 py-3 text-center font-semibold text-ink">
                Yes
              </td>
            </tr>
            <tr className="border border-border bg-white">
              <td className="px-4 py-3">
                With outside companies for their own marketing purposes
              </td>
              <td className="px-4 py-3 text-center font-semibold text-ink">
                No
              </td>
            </tr>
            <tr className="border border-border bg-white">
              <td className="px-4 py-3">
                With affiliates (Klein Wealth Management has no affiliates)
              </td>
              <td className="px-4 py-3 text-center font-semibold text-ink">
                No
              </td>
            </tr>
            <tr className="border border-border bg-white">
              <td className="px-4 py-3">
                Sale of your personal information to anyone
              </td>
              <td className="px-4 py-3 text-center font-semibold text-ink">
                No
              </td>
            </tr>
          </tbody>
        </table>
        <p>
          Service providers who receive your information are required to keep it
          confidential and use it only for the services they provide to us.
          Because we share information only as permitted by law and do not share
          it for marketing purposes, federal law does not require us to offer
          you an opt out. If our practices change, we will notify you in advance
          and explain any choices you have.
        </p>
        <h2 className={headingStyle}>How We Safeguard Information</h2>
        <p>
          We maintain administrative, technical, and physical safeguards that
          are reasonably designed to protect the security and confidentiality of
          your information. These include:
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>Restricted access.</strong> Access to client information is
            limited to those who need it to serve you, and everyone acting on
            the firm’s behalf is bound by strict confidentiality policies and
            receives privacy and security training.
          </li>
          <li>
            <strong>Secure systems.</strong> Password protected and multi factor
            authenticated access to our computer systems, client portals, and
            files, with information stored and transmitted using secure,
            encrypted platforms.
          </li>
          <li>
            <strong>Service provider oversight.</strong> Confidentiality
            agreements with the companies we hire, and review of their security
            practices before and while we work with them.
          </li>
          <li>
            <strong>Secure disposal.</strong> Records containing personal
            information are shredded or permanently deleted when they are no
            longer needed.
          </li>
          <li>
            <strong>Incident response.</strong> A written response program to
            detect, respond to, and recover from unauthorized access to client
            information.
          </li>
        </ul>
        <h2 className={headingStyle}>Website Visitors</h2>
        <p>
          When you visit our website, we may automatically collect limited,
          non-identifying usage information, such as pages viewed, referring
          website, device and browser type, and approximate location, using a
          privacy-focused analytics service. This service does not use cookies
          and does not track you across other websites.
        </p>
        <p>
          If you contact us through our website form, we collect the information
          you provide (such as your name, email address, phone number, and
          message) to respond to your inquiry. We use service providers to host
          our website and deliver form submissions to us; they are permitted to
          use your information only to provide those services. We do not sell
          your information.
        </p>
        <p>
          Numbers you enter in our website calculators are processed in your
          browser and are not sent to us or stored. Some articles include
          YouTube videos. If you play one, YouTube may collect information under
          its own privacy policy.
        </p>
        <h2 className={headingStyle}>If a Breach Occurs</h2>
        <p>
          If sensitive information about you is accessed or used without
          authorization, we will notify you as soon as practicable, and no later
          than 30 days after we become aware of the incident, unless a law
          enforcement agency requests a delay. The notice will describe what
          happened, the type of information involved, and steps you can take to
          protect yourself.
        </p>
        <h2 className={headingStyle}>Changes to This Policy</h2>
        <p>
          We provide this policy when you become a client. We will provide an
          updated notice if we change how we collect, use, or share your
          information. State law may provide you with additional privacy rights,
          and we will honor those that apply to you.
        </p>
        <h2 className={headingStyle}>Contact Information</h2>
        <p>
          If you have any questions, concerns, or comments about our privacy
          policy, please contact:
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>Name:</strong> Bryan Klein, CFP®
          </li>
          <li>
            <strong>Title:</strong> Principal Wealth Advisor
          </li>
          <li>
            <strong>Phone:</strong>{" "}
            <a href="tel:+19049101426" className={linkStyle}>
              904-910-1426
            </a>
          </li>
          <li>
            <strong>Email:</strong>{" "}
            <a href="mailto:bryan@klein-wealth.com" className={linkStyle}>
              bryan@klein-wealth.com
            </a>
          </li>
        </ul>
      </div>
    </CompliancePage>
  );
}
