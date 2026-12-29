import { Clauses, CompanyAddress, Facts, LegalPage, LegalSection, Mail, Phone, Review, legalMetadata } from '../../../../components/sections/LegalDoc';

/*
 * The agreement's own clauses refer to each other by number ("Section 2 or Section 9"), so sections 1 to 11 keep
 * their numbers and wording. The sections without a number only help readers find their way.
 */

const PATH = '/Term-condition.html';

export const metadata = legalMetadata({
  path: PATH,
  title: 'Terms of Service | Scout Agentics',
  description: 'Read the Scout Terms of Service: the A&I Products Agreement covering licenses, customer responsibilities, fees, warranties, liability and termination.',
});

const TOC = [
  { id: 'introduction', label: 'Introduction' },
  { id: 'agreement', label: 'Acceptance of terms' },
  { id: 'license', label: '1. License' },
  { id: 'professional-services', label: '2. Professional services' },
  { id: 'customer-data', label: '3. Customer data' },
  { id: 'consideration', label: '4. Fees and payment' },
  { id: 'term-and-termination', label: '5. Term and termination' },
  { id: 'indemnification', label: '6. Indemnification' },
  { id: 'warranty', label: '7. Warranty' },
  { id: 'disclaimer', label: '8. Limitation of liability' },
  { id: 'confidential-information', label: '9. Confidential information' },
  { id: 'general', label: '10. General' },
  { id: 'google-workspace-connectors', label: '11. Google connectors' },
  { id: 'account-and-access', label: 'Account and access' },
  { id: 'changes-to-terms', label: 'Changes to terms' },
  { id: 'contact', label: 'Contact' },
];

export default function Page() {
  return (
    <LegalPage
      id="pg-Term-condition"
      path={PATH}
      title="Terms of Service"
      lead="The agreement between A&I Solutions, Inc. and customers who use the A&I Products, including Scout."
      meta="Last Updated 14 June 2024"
      toc={TOC}
    >
      <LegalSection id="introduction" title="Introduction">
        <p>These terms are the A&I Products Agreement. This list shows where each topic is covered:</p>
        <Facts
          rows={[
            ['Services and usage', <><a href="#license">Section 1, License</a> and <a href="#professional-services">Section 2, Professional services</a></>],
            ['Your responsibilities', <><a href="#restrictions">Restrictions in Section 1</a>, <a href="#indemnification">Section 6, Indemnification</a> and <a href="#compliance">Compliance with laws in Section 10</a></>],
            ['Account and access', <><a href="#account-and-access">Account and access</a> and <a href="#google-workspace-connectors">Section 11, Google Workspace connectors</a></>],
            ['Intellectual property', <><a href="#restrictions">Section 1, License</a> and <a href="#customer-data">Section 3, Customer data</a></>],
            ['Liability', <a key="l" href="#disclaimer">Section 8, Disclaimer and limitation of liability</a>],
            ['Termination', <a key="t" href="#term-and-termination">Section 5, Term and termination</a>],
          ]}
        />
      </LegalSection>

      <LegalSection id="agreement" title="Acceptance of Terms: A&I Products Agreement">
        <p className="ldoc-caps">BY CLICKING ON THE “I ACCEPT” OR SIMILARLY LABELLED BUTTON OR BY USING OR OTHERWISE EXERCISING ANY RIGHTS PROVIDED BELOW TO USE THE A&I PRODUCTS (AS DEFINED BELOW) OFFERED BY A&I SOLUTIONS, INC., (“A&I”), INCLUDING, FOR EXAMPLE, BY ACCESSING OR USING THE A&I PRODUCTS OR RECEIVING SERVICES PERFORMED BY OR ON BEHALF OF A&I (INCLUDING ANY PROFESSIONAL SERVICES (AS DEFINED BELOW)), THIS ENTITY, INDIVIDUAL OR ORGANIZATION (“CUSTOMER”) CONSENTS TO BE BOUND BY THIS AGREEMENT, OR, IF APPLICABLE, BY THE TERMS OF A CURRENTLY EFFECTIVE WRITTEN AGREEMENT REGARDING THE USE OF THE PRODUCT AND SIGNED BY AN AUTHORIZED AGENT OF CUSTOMER AND BY A&I.</p>
      </LegalSection>

      <LegalSection id="license" num={1} title="License">
        <ol type="a">
          <li>
            <p><strong>License.</strong> During the Term defined below, A&I grants to Customer a non-exclusive, non-transferable, non-sublicensable license to use the A&I Products specified on an Order Form (as defined below) for Customer’s internal business purposes for the scope set forth on the Order Form executed by Customer and A&I or A&I’s authorized reseller. (each, a “A&I Order Form).</p>
            <p>“A&I Products” means the proprietary software and hosted products of A&I and its licensors. “Order Form” means any statement of work, order form or other document (including an online document), website or form specifying A&I Products and services to be performed by A&I.</p>
          </li>
          <li>
            <p id="restrictions"><strong>Restrictions.</strong> Customer shall not, and shall not authorize any third party to:</p>
            <Clauses
              items={[
                ['(a)', 'sublicense, use or duplicate the A&I Products, or any portion thereof, except as expressly authorized in this Agreement;'],
                ['(b)', 'use the A&I Products by, or for the benefit of any third party;'],
                ['(c)', 'modify, translate, or prepare derivative works based upon the A&I Products;'],
                ['(d)', 'reverse-compile or decompile, disassemble or otherwise reverse engineer the A&I Products, except to the extent expressly required to be permitted by applicable law;'],
                ['(e)', 'rent, lease, loan, sell, transfer, or distribute the A&I Products or any copy or portion thereof, to any other person or entity;'],
                ['(f)', 'alter, remove, or obscure any copyright, trademark, or other proprietary notices or confidentiality legend on or in the A&I Products;'],
                ['(g)', 'use the A&I Products to process, store or transmit infringing, libelous, or otherwise unlawful or tortious material, or to store or transmit material in violation of third-party privacy or other rights; and/or'],
                ['(h)', 'use the A&I Products to process, store or transmit viruses, worms, time bombs, Trojan horses and other harmful or malicious code, files, scripts, agents or programs.'],
              ]}
            />
            <p>Except for the license expressly granted by A&I to Customer under this Agreement A&I reserves all right, title and interests in and to the A&I Products and any derivative works thereof, and all intellectual property rights therein. Customer shall be responsible and liable for any action or inaction of any individual who obtains access to the A&I Products as a result of Customer’s acts or omissions.</p>
          </li>
          <li>
            <p><strong>Third Party Products.</strong> If the A&I Products licensed by Customer include Third Party Products, Customer acknowledges that its use of the Third Party Products are pursuant to the relevant provisions of A&I’s agreement with A&I’s licensor of those products (the “Third Party Terms”) which is incorporated by reference and which A&I will make available to Customer upon request. In addition to the provisions of this Agreement, Customer agrees to comply with the Third Party Terms.</p>
          </li>
          <li>
            <p><strong>Hardware Subscription.</strong> If the A&I Products include any hardware subscription, the terms and conditions located at <Review inline>For review: add the link to the hardware terms</Review> shall govern that hardware.</p>
          </li>
        </ol>
      </LegalSection>

      <LegalSection id="professional-services" num={2} title="Professional Services">
        <p>If Customer has elected to purchase professional services, including services related to the A&I Products (“Professional Services”), A&I will provide those Professional Services in accordance with the SOW provided by A&I. A&I may need to rely on Customer for access to certain hardware, software, systems, data and personnel to provide the Professional Services. A&I’s responsibility to provide the Professional Services will be adjusted equitably to reflect Customer’s actions or inactions or changes to Customer’s systems.</p>
      </LegalSection>

      <LegalSection id="customer-data" num={3} title="Customer Data">
        <p>“Customer Data” means Customer’s data pertaining to Customer’s employees, customers, users or other individuals provided by Customer to A&I. Customer shall own all intellectual property rights in and to the Customer Data provided that Customer grants A&I a worldwide unlimited, license to use the Customer Data for the purposes of performing under this Agreement including, without limitation, the right to make the Customer Data available to A&I’s vendors and to third parties authorized or selected by Customer in the course of using the A&I Products.</p>
        <p>A&I will provide reasonable security measures for any hosted services related to the A&I Products. Upon any expiration or termination of this Agreement, A&I will unless legally prohibited, delete all Customer Data in its possession. Any Customer Data will be subject to A&I’s Privacy Policy as set forth at <a href="/Privacy-policy.html">https://www.scoutagentics.com/Privacy-policy.html</a>.</p>
      </LegalSection>

      <LegalSection id="consideration" num={4} title="Consideration">
        <ol type="a">
          <li>
            <p>The Fee for the A&I Products during the Term shall be as set forth on the A&I Order Form subject to modification as set forth herein. A&I or its authorized reseller may change the Fee for any Renewal Term (as defined below) by providing Customer notice. Except as otherwise set forth in an Order Form, all fees paid under this Agreement (collectively “Fees”) shall be payable in U.S. dollars. Excluding taxes based on A&I’s income, Customer is liable for all taxes, duties and customs fees associated with the Fees, whether or not A&I or its authorized reseller invoices Customer for those taxes, duties or customs fees.</p>
          </li>
          <li>
            <p>Except as otherwise set forth in an Order Form, payments of Fees are due within 30 days of the date of the invoice issued by A&I or its authorized reseller. Past due payments shall be subject to interest on a monthly basis, calculated at one and one-half percent (1.5%) per month of the unpaid balance or the maximum rate allowable by law.</p>
            <p>Any dispute of an invoice by Customer must be received within in writing with a reasonably detailed, good faith explanation of the dispute within 5 days of Customer’s receipt thereof or the invoice shall be deemed correct. Except as otherwise expressly provided in this Agreement, Customer shall not be entitled to any refund of any Fees. If Customer disputes an invoice within the 5-day period set forth above, Customer may withhold payment of the disputed portion of the invoice until the dispute is resolved. The parties shall use good faith efforts to resolve the dispute as quickly as possible. An invoice dispute shall not entitle Customer to withhold payment for any undisputed portion of any invoice, which shall remain payable upon its terms.</p>
          </li>
          <li>
            <p>A&I or its resellers may invoice Customer the Fees applicable to any use of the A&I Products or Professional Services in excess of the quantity for which Customer has previously paid Fees, prorated for the remainder of the Initial Term or then-current Renewal Term at A&I’s then-current rates (except as otherwise set forth in the applicable Order Form).</p>
          </li>
        </ol>
      </LegalSection>

      <LegalSection id="term-and-termination" num={5} title="Term and Termination">
        <p>The term of this Agreement shall commence on the earlier of the date this Agreement is accepted by the Customer or the date Customer installs or otherwise accesses the A&I Products or A&I beings performing any Professional Services (the “Effective Date”) and shall continue for the term set out on the A&I Order Form or, if the parties have not executed a A&I Order Form, for 30 days (the “Initial Term”).</p>
        <p id="renewal">Upon the expiration of the Initial Term or any Renewal Term, this Agreement will automatically renew for an additional term of equal duration to the Initial Term (each, a “Renewal Term”) subject to A&I’s then-current pricing, terms and conditions unless</p>
        <Clauses
          items={[
            ['(i)', 'A&I provides Customer with notice of its intent not to renew at least 5 days before the end of the Initial Term then-current Renewal Term; or'],
            ['(ii)', 'Customer provides A&I notice of its intent not to renew at least 5 days before the end of the Initial Term then-current Renewal Term.'],
          ]}
        />
        <p>(The Initial Term and any Renewal Terms are the “Term”.) This Agreement may be terminated by either party:</p>
        <Clauses
          items={[
            ['(a)', 'upon ten (10) days written notice if the other party materially breaches any provision of this Agreement and the breach remains uncured within that ten (10) day period; or'],
            ['(b)', 'effective immediately, if the other party ceases to do business, or otherwise terminates its business operations; or'],
            ['(c)', 'effective immediately, if the other party becomes insolvent or seeks protection under any bankruptcy, receivership, trust deed, creditors arrangement, composition or comparable proceeding, or if any proceeding of that nature is filed against it; or'],
            ['(d)', <>immediately, upon any breach of <a href="#professional-services">Section 2</a> or <a href="#confidential-information">Section 9</a> of this Agreement.</>],
          ]}
        />
        <p>Upon any expiration or termination of this Agreement:</p>
        <Clauses
          items={[
            ['(x)', 'all licenses and rights granted by A&I to Customer hereunder shall terminate; and'],
            ['(y)', 'Customer will cease all use of the A&I Products; and'],
            ['(z)', 'and Customer shall immediately return to A&I the A&I Products and any A&I Confidential Information.'],
          ]}
        />
        <p>The provisions of Sections 1.2, 4, 5, 6, 8, 9 and 10 shall survive and remain effective after the effective date of termination or expiration of this Agreement.</p>
      </LegalSection>

      <LegalSection id="indemnification" num={6} title="Indemnification">
        <p>Customer shall defend, indemnify and hold harmless A&I, its licensors, vendors, employees, consultants and officers (including payment of attorneys’ fees, expert fees and court costs) from any damages or third-party claims arising out of</p>
        <Clauses
          items={[
            ['(a)', 'any breach by Customer of this Agreement;'],
            ['(b)', 'any breach by Customer of the CA Terms; or'],
            ['(c)', 'any claims that any Customer Data infringes or violates any laws or regulations or any third-party intellectual property or other proprietary rights.'],
          ]}
        />
      </LegalSection>

      <LegalSection id="warranty" num={7} title="Warranty">
        <ol type="a">
          <li>
            <p><strong>A&I Products Warranty.</strong> If A&I Products are provided pursuant to a A&I Order Form for any purpose other than Customer’s evaluation, A&I warrants to Customer that, during the Term the A&I Products will materially perform in accord with their Documentation. A&I’s entire liability and Customer’s sole and exclusive remedy for any breach of the preceding warranty will be for A&I to remedy the non-conformity or, if A&I is unable to do so in a timely manner, to terminate the relevant Order Form and provide a refund of any Fees applicable to any period of the non-conformity and any prepaid, unused Fees applicable to the period after the date of termination.</p>
            <p>The foregoing warranties do not cover non-conformances due to:</p>
            <Clauses
              items={[
                ['(x)', 'any modification, reconfiguration or maintenance of the A&I Products performed by anyone other than A&I;'],
                ['(y)', 'any use of the A&I Products on a system that does not meet A&I’s minimum standards; or'],
                ['(z)', 'any software or hardware not provided by A&I.'],
              ]}
            />
          </li>
          <li>
            <p><strong>A&I Professional Services Warranty.</strong> A&I warrants that all Professional Services shall be performed in a manner conforming to generally accepted industry standards and practices for similar Professional Services. A&I will have no liability for any failure to provide Professional Services resulting from Customer’s failure to provide any resources set forth in the Order Form. A&I’s entire liability and Customer’s sole remedy for any breach of the preceding warranty will be for A&I to re-perform the nonconforming Professional Services</p>
          </li>
          <li>
            <p><strong>Warranty Notice.</strong> A&I shall be responsible under the warranties in this Agreement only if Customer provides A&I with a written warranty claim detailing the non-conformity within</p>
            <Clauses
              items={[
                ['(a)', '10 days of the non-conformity in the case of the A&I Products; and'],
                ['(b)', '10 days of the original performance of the non-conforming Professional Services in the case of Professional Services.'],
              ]}
            />
          </li>
        </ol>
      </LegalSection>

      <LegalSection id="disclaimer" num={8} title="Disclaimer; Limitation of Liability">
        <p className="ldoc-caps">EXCEPT AS EXPRESSLY SET FORTH HEREIN, TO THE MAXIMUM EXTENT PERMITTED BY LAW, THE A&I PRODUCTS, PROFESSIONAL SERVICES AND ANY OTHER PRODUCTS, MATERIALS OR SERVICES PROVIDED BY A&I ARE PROVIDED WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY OR FITNESS FOR A PARTICULAR PURPOSE.</p>
        <p className="ldoc-caps">CUSTOMER’S SOLE REMEDY AND A&I’S SOLE LIABILITY FOR ANY BREACH OF THIS AGREEMENT SHALL BE TO TERMINATE THE AGREEMENT, CEASE ALL USE OF THE A&I PRODUCTS AND IMMEDIATELY RETURN TO A&I THE A&I PRODUCTS AND ALL DUPLICATES, AND ANY A&I CONFIDENTIAL INFORMATION.</p>
        <p className="ldoc-caps">IN NO EVENT SHALL A&I BE LIABLE FOR CONSEQUENTIAL, EXEMPLARY, PUNITIVE, INCIDENTAL, INDIRECT OR SPECIAL DAMAGES OR COSTS, INCLUDING LOST PROFITS OR COSTS OF PROCUREMENT OF SUBSTITUTE GOODS, WHETHER OR NOT IT HAS BEEN ADVISED OF THE POSSIBILITY OF THOSE DAMAGES OR COSTS. IN NO EVENT WILL THE AGGREGATE LIABILITY OF A&I OR ANY OF ITS THIRD-PARTY LICENSORS UNDER ANY THEORY OF LIABILITY EXCEED THE GREATER OF (a) THE FEES RECEIVED BY A&I FROM CUSTOMER IN THE 6 MONTHS PRIOR TO WHICH THE CLAIM AROSE; OR (b) ONE HUNDRED DOLLARS ($100). THE LIMITATIONS IN THIS SECTION SHALL APPLY REGARDLESS OF WHETHER ANY REMEDY SET FORTH HEREIN FAILS OF ITS ESSENTIAL PURPOSE OR OTHERWISE.</p>
        <p className="ldoc-caps">A&I MAKES NO REPRESENTATIONS OR WARRANTIES WITH RESPECT TO ANY THIRD-PARTY SITES, SERVICES OR CONTENT WHICH ARE MADE AVAILABLE THROUGH THE A&I PRODUCTS (“THIRD-PARTY CONTENT”). A&I DISCLAIMS ALL LIABILITY WITH RESPECT TO ANY THIRD-PARTY CONTENT.</p>
      </LegalSection>

      <LegalSection id="confidential-information" num={9} title="Confidential Information">
        <p>Customer acknowledges that it may receive from A&I confidential information relating to A&I. That information shall belong solely to A&I and includes, but is not limited to, the terms of this Agreement and other technical, business, marketing and financial information, and any data not previously known that could reasonably be considered confidential or proprietary (“Confidential Information”). Confidential Information shall not include information which:</p>
        <Clauses
          items={[
            ['(a)', 'is already known to Customer prior to disclosure by A&I;'],
            ['(b)', 'becomes publicly available without fault of Customer;'],
            ['(c)', 'is rightfully obtained by Customer from a third party without restriction as to disclosure; or'],
            ['(d)', 'is approved for release by written authorization of A&I.'],
          ]}
        />
        <p>During and after the term of this Agreement, Customer shall:</p>
        <Clauses
          items={[
            ['(y)', 'not use (except as expressly authorized by this Agreement) or disclose Confidential Information without the prior written consent of A&I; and'],
            ['(z)', 'take all reasonable measures to maintain the Confidential Information in confidence.'],
          ]}
        />
        <p>Information shall not be deemed confidential if it becomes public without breach of this Agreement by Customer. The A&I Products and all technical information relating thereto shall be considered Confidential Information of A&I. Customer may disclose Confidential Information to the extent required by law, provided that Customer gives A&I reasonable advance notice of the required disclosure and the opportunity to obtain appropriate confidential treatment for the Confidential Information.</p>
        <p>A&I may disclose aspects of this Agreement to its licensors to the extent required under the agreement with the licensor. A&I will be free to use any data, metadata and information it so collects relating to the A&I Products and may allow others to do so.</p>
      </LegalSection>

      <LegalSection id="general" num={10} title="General">
        <ol type="a">
          <li>
            <p id="compliance"><strong>Compliance with Laws; Export Control.</strong> Customer shall use the A&I Products in compliance with all applicable laws, statutes, rules and regulations. Except as expressly permitted in this Agreement, Customer shall not export or import the A&I Products (including any Documentation) or any technical information provided under this Agreement.</p>
          </li>
          <li>
            <p><strong>U.S. Government End-Purchaser.</strong> As defined in FAR section 2.101, DFAR section 252.227-7014(a)(1) and DFAR section 252.227-7014(a)(5) or otherwise, all A&I Products and accompanying documentation provided by A&I are “commercial items,” “commercial computer software” and/or “commercial computer software documentation.” Consistent with DFAR section 227.7202 and FAR section 12.212, any use, modification, reproduction, release, performance, display, disclosure or distribution thereof by or for the U.S. Government shall be governed solely by these terms and shall be prohibited except to the extent expressly permitted by these terms.</p>
          </li>
          <li>
            <p><strong>Miscellaneous.</strong> Customer consents to A&I’s use of Customer name and logo and general description of Customer’s relationship with A&I in press releases and other marketing materials and appearances. Customer agrees to receive marketing communications and other solicitations and materials from A&I, as determined by A&I in its sole discretion.</p>
            <p>Neither this Agreement, nor any rights, licenses nor any obligations hereunder, may be assigned by Customer without the prior written consent of A&I. Any attempted assignment in violation of this Agreement shall be void and without effect.</p>
            <p>Should any term of this Agreement be declared void or unenforceable by any court of competent jurisdiction, that provision shall modified, limited or eliminated to the minimum extent necessary and the declaration shall have no effect on the remaining terms hereof, which shall continue in full force and effect. The failure of either party to enforce any rights granted hereunder or to take action against the other party in the event of any breach hereunder shall not be deemed a waiver by that party as to subsequent enforcement of rights or subsequent actions in the event of future breaches.</p>
            <p id="governing-law">This Agreement shall be governed by and construed in accordance with the laws of the United States and the State of Georgia, excluding rules governing conflict of law and choice of law. The federal and state courts within Gwinnet County, Georgia shall have exclusive jurisdiction to adjudicate any dispute arising out of this Agreement. Each party hereto expressly consents to the personal jurisdiction of, and venue in, those courts and service of process being affected upon it by registered mail sent to the address set forth at the beginning of this Agreement in the case of A&I, and by registered mail to any address provided by Customer to A&I in the case of Customer. The parties agree that the UN Convention on Contracts for the International Sale of Goods (Vienna, 1980) and the Uniform Computer Information Transaction Act or similar federal or state laws or regulations shall not apply to this Agreement.</p>
            <Review>this clause refers to an address “at the beginning of this Agreement”, but no address is given there. Add the address for legal notices.</Review>
            <p>This Agreement sets forth the entire agreement of the parties with respect to the subject matter contained herein, and no oral or written statement or representations not contained in this Agreement shall have any force or effect. Customer’s representative identified herein represents and warrants that all information provided hereunder is true and accurate and that he/she has the authority to bind Customer to the terms herein.</p>
            <p id="amendments">This Agreement may be amended only upon the written consent of both parties. In the event the parties enter into, or have entered into a formal written agreement, including, without limitation an agreement which the parties have electronically signed, the terms of that agreement shall control over the terms of this Agreement.</p>
          </li>
        </ol>
      </LegalSection>

      <LegalSection id="google-workspace-connectors" num={11} title="Google Workspace Connectors">
        <p>If you connect a Google account to the A&I Products, you represent that you are authorized to grant that access, and — where the account belongs to an organization — that you are permitted by that organization to do so. Your use of Google services through the A&I Products remains subject to your agreement with Google. You may revoke access at any time as described in our <a href="/Privacy-policy.html#revoking-access">Privacy Policy</a>. A&I Solutions is not responsible for actions taken on your behalf by agents you configure, or for changes those agents make to your Google data.</p>
      </LegalSection>

      <LegalSection id="account-and-access" title="Account and Access">
        <p>The rules on who may access the A&I Products are in <a href="#restrictions">Section 1, License</a>. The rules for connecting a Google account are in <a href="#google-workspace-connectors">Section 11</a>.</p>
        <Review>the agreement has no section on user accounts. Legal counsel to supply terms on opening an account, keeping sign-in details safe and suspending access, if these are wanted.</Review>
      </LegalSection>

      <LegalSection id="changes-to-terms" title="Changes to Terms">
        <p>How this Agreement can change is set out in <a href="#amendments">Section 10, General</a>. The terms that apply on renewal are set out in <a href="#renewal">Section 5, Term and termination</a>, and changes to fees in <a href="#consideration">Section 4, Consideration</a>.</p>
      </LegalSection>

      <LegalSection id="contact" title="Contact Information">
        <Facts
          rows={[
            ['Company', 'A&I Solutions, Inc.'],
            ['Address', <CompanyAddress key="a" />],
            ['Phone', <Phone key="p" />],
            ['Email', <Mail key="m" to="sales@anisolutions.com" />],
            ['Contract questions', <Review key="r" inline>For review: add the email address for questions about these terms</Review>],
          ]}
        />
        <p>You can also use the form on our <a href="/contact-us.html">Contact page</a>.</p>
      </LegalSection>
    </LegalPage>
  );
}
