import { LegalPage, LegalSection, Mail, Phone, Review, legalMetadata } from '../../../../components/sections/LegalDoc';

const PATH = '/Privacy-policy.html';

export const metadata = legalMetadata({
  path: PATH,
  title: 'Privacy Policy | Scout Agentics',
  description: "Read Scout's Privacy Policy: what information we collect, how we use and share it, how we protect it, how long we keep it, and the privacy rights you have.",
});

/** The topics the policy says it explains, each linked to its section. */
const EXPLAINS = [
  ['information-we-collect', 'The type of information we collect'],
  ['how-we-collect', 'How A&I Solutions, Inc collects your information, including tracking and cookies'],
  ['how-we-use', 'How A&I Solutions, Inc uses your personal information'],
  ['correct-or-update', 'How you can correct or update the information A&I Solutions, Inc has'],
  ['object-or-restrict', 'Rights to object or restrict processing of Personal Information'],
  ['who-we-share-with', 'Who we may share information with'],
  ['do-not-track', 'How we handle Do Not Track requests'],
  ['linked-sites', 'Linked sites and services'],
  ['data-security', 'Data security'],
  ['retention', 'Retention of your information'],
  ['california-residents', 'Notice of privacy rights to California residents'],
  ['eea-residents', 'Notice of privacy rights to residents of the European Union Area'],
  ['contact', 'How to contact us'],
];

const TOC = [
  { id: 'introduction', label: 'Introduction' },
  { id: 'changes', label: 'Changes to this policy' },
  { id: 'information-we-collect', label: '1. Information we collect' },
  { id: 'how-we-collect', label: '2. Tracking and cookies' },
  { id: 'how-we-use', label: '3. How we use it' },
  { id: 'correct-or-update', label: '4. Correcting or updating it' },
  { id: 'commercial-messages', label: '5. Commercial messages' },
  { id: 'object-or-restrict', label: '6. Objecting or restricting' },
  { id: 'international-transfers', label: '7. International transfers' },
  { id: 'who-we-share-with', label: '8. Who we share with' },
  { id: 'do-not-track', label: '9. Do Not Track' },
  { id: 'linked-sites', label: '10. Linked sites' },
  { id: 'data-security', label: '11. Data security' },
  { id: 'retention', label: '12. Data retention' },
  { id: 'california-residents', label: '13. California residents' },
  { id: 'eea-residents', label: '14. EEA residents' },
  { id: 'contact', label: '15. Contact' },
  { id: 'ccpa', label: 'California (CCPA) schedule' },
  { id: 'google-user-data', label: '16. Google user data' },
];

export default function Page() {
  return (
    <LegalPage
      id="pg-Privacy-policy"
      path={PATH}
      title="Privacy Policy"
      lead="How A&I Solutions, Inc., the company that operates Scout, collects, uses, shares and protects your information."
      meta={<>Our Privacy Policy was updated on December 9, 2026. Last Reviewed By: <time dateTime="2026-12-09">December 09, 2026</time></>}
      toc={TOC}
    >
      <LegalSection id="introduction" title="Introduction">
        <p>A&I Solutions, Inc. (collectively “A&I Solutions, Inc,” “we”, “our” or “us”) knows you care about how your Personal Information is used and shared, and we take your privacy seriously. Please read the following to learn more about our Privacy Policy.</p>
        <p>By using or accessing A&I Solutions, Inc’s Website or by using any of A&I Solutions, Inc’s materials or services (the “A&I Solutions, Inc Solution”) in any manner, you acknowledge that you accept the practices and policies outlined in this Privacy Policy, and you hereby consent that we may collect, use, and share your information in the following ways.</p>
      </LegalSection>

      <LegalSection id="changes" title="Changes to this Privacy Policy">
        <p>A&I Solutions, Inc may make changes to this Privacy Policy. The most current version of the Privacy Policy will govern A&I Solutions, Inc’s use of information about you and will be located at <a href={PATH}>privacy policy</a>. If A&I Solutions, Inc makes material changes to this Privacy Policy, A&I Solutions, Inc will notify you by posting a notice on our website and may send an email to the address A&I Solutions, Inc has on file for your account, if applicable.</p>
        <p>This Privacy Policy explains:</p>
        <ul>
          {EXPLAINS.map(([id, text]) => <li key={id}><a href={`#${id}`}>{text}</a></li>)}
        </ul>
      </LegalSection>

      <LegalSection id="information-we-collect" num={1} title="The type of information we collect">
        <h3>Information you provide</h3>
        <p>A&I Solutions, Inc. may collect information that you provide to A&I Solutions, Inc in connection with your use of the A&I Solutions, Inc Solution when you:</p>
        <ul>
          <li>Register your account with A&I Solutions, Inc as a user of the A&I Solutions, Inc Solution (“Customers”)</li>
          <li>Make changes to your user profile information</li>
          <li>Send email messages, forms, or other information to A&I Solutions, Inc or other users using the A&I Solutions, Inc Solution, or</li>
          <li>Install, use or otherwise interact with the A&I Solutions, Inc Solution.</li>
        </ul>
        <p>This information may include your first and last name, your address, email address, telephone number, your location, and any additional information you provide to A&I Solutions, Inc during the account registration process or via the A&I Solutions, Inc Solution.</p>
        <h3>Technical information</h3>
        <p>A&I Solutions, Inc. may also collect certain technical information about your use of the A&I Solutions, Inc Solution. This technical information may include technical information about your device(s), browser type and version, geo-location information, computer and connection information, statistics on page views, traffic to and from the A&I Solutions, Inc Solution, ad data, Wi-Fi connection information, internet protocol (“IP”) address, and standard web log information.</p>
        <h3>Contact, billing and company information</h3>
        <p>Additionally, when expressing an interest in obtaining additional information about the A&I Solutions, Inc Solution or registering to use the A&I Solutions, Inc Solution, we require you to provide us with personal contact information, such as your name, company name, address, phone number, and email address (“Required Information”).</p>
        <p>Although we use third party service providers to process payments, when purchasing access to the A&I Solutions, Inc Solution, we may require you to provide our payment processing service providers with financial and billing information, such as billing name and address, credit card number, and the number of employees within your company that will be using the A&I Solutions, Inc Solution (“Financial Information”).</p>
        <p>We may also ask you to provide additional information, such as company annual revenues, number of employees, or industry (“Optional Information”). Required Contact Information, Billing Information, and Optional Information about Customers are referred to collectively as “Customer Data.”</p>
      </LegalSection>

      <LegalSection id="how-we-collect" num={2} title="How A&I Solutions, Inc Collects Your Information; Tracking and Cookies">
        <p>When you register for an account with A&I Solutions, Inc., we may ask you to provide us with certain information in order to create your account, and to provide you with our A&I Solutions, Inc Solution. This information is collected by us when you fill out forms that may be provided to you through the A&I Solutions, Inc Solution.</p>
        <h3>Cookies and similar technologies</h3>
        <p>A&I Solutions, Inc. and third parties we interact with, including our third-party service providers, may use cookies, web beacons, hashed identifiers derived from email addresses for the purposes of cross-device tracking for targeted advertising, local shared objects (sometimes called “flash cookies”), and similar technologies in connection with your use of the A&I Solutions, Inc Solution to provide and support the A&I Solutions, Inc Solution (collectively referred to in this policy as “Cookies”).</p>
        <p>Cookies are small data files that may have unique identifiers, and reside, among other places, on your mobile device, in emails we send to you, and on our applications. Locally shared objects or “flash cookies” are data files that can be created on your computer by the websites you visit and are a way for websites to store information for later use. Locally stored objects are different than cookies because they are stored in different parts of your computer than cookies. Web beacons are small strings of code that provide a method for delivering a graphic image on a web page or in an email message for the purpose of transferring data.</p>
        <h3>What Cookies are used for</h3>
        <p>If Cookies are used, they may be used to collect information about you and your use of the A&I Solutions, Inc Solution, such as your browser type, preferences, data relating to content that has been displayed to you or that you have clicked on, and the date and time of your use. Cookies may also be used in order to further features and processes on the A&I Solutions, Inc Solution, provide authentication and security for your transactions using the A&I Solutions, Inc Solution, store your preferences, facilitate relevant advertising, and help us learn more about how users engage with the A&I Solutions, Inc Solution.</p>
        <h3>Third-party providers</h3>
        <p>We sometimes use service providers to help us provide certain products and services or to integrate other features. These third-party providers may collect information when you view or use them, including information about you and your device or browser. They may do this using Cookies or similar technologies. These third-party providers also may use these technologies to help share information with us, like how you use their website or application. To learn more about the information they collect or receive, review their privacy policies.</p>
        <h3>Data submitted by our Customers</h3>
        <p>As part of using our A&I Solutions, Inc Solution, A&I Solutions, Inc’s Customers may submit to A&I Solutions, Inc electronic data or information (“Submitted Data”) that constitutes personal information of other individuals. Such data may include an individual’s name, email address, phone number or any other data that the Customer chooses to submit to us. A&I Solutions, Inc generally has no direct relationship with the individuals to whom Submitted Data may pertain. A&I Solutions, Inc processes Submitted Data on behalf of our Customers and any uses of Customer Data by A&I Solutions, Inc are done so pursuant to our <a href="/Term-condition.html">Terms of Service</a>.</p>
      </LegalSection>

      <LegalSection id="how-we-use" num={3} title="How A&I Solutions, Inc Uses Your Information">
        <p>A&I Solutions, Inc may use your information to:</p>
        <ul>
          <li>Provide access to the A&I Solutions, Inc Solution to communicate with you</li>
          <li>Personalize, customize, measure, and improve A&I Solutions, Inc’s products, services, content, and advertising</li>
          <li>Prevent, detect, and investigate potentially prohibited or illegal activities or a breach of the applicable agreement(s) between you and A&I Solutions, Inc</li>
          <li>Analyze the accuracy, effectiveness, usability, or popularity of the A&I Solutions, Inc Solution</li>
          <li>Generate and review reports and data about A&I Solutions, Inc’s user base and A&I Solutions, Inc Solution usage patterns</li>
          <li>Compile aggregate data for internal and external business purposes</li>
          <li>Resolve disputes and troubleshoot problems; and</li>
          <li>Contact you with information, including promotional, marketing, and advertising information and recommendations that A&I Solutions, Inc believes may be of interest to you.</li>
        </ul>
        <p>Consistent with applicable laws, including United States CAN-SPAM laws, if you do not wish to receive commercial emails, you may unsubscribe following the instructions on any email. We may still send you administrative notices, however.</p>
        <p>We endeavor to protect the privacy of your account and other Personal Information we hold in our records, but unfortunately, we cannot guarantee complete security. Unauthorized entry or use, hardware or software failure, and other factors, may compromise the security of user information at any time. In particular, you acknowledge that A&I Solutions, Inc is not responsible for any loss of any passwords or login information which you receive for access to the A&I Solutions, Inc Solution which results from your failure to keep that information secure.</p>
      </LegalSection>

      <LegalSection id="correct-or-update" num={4} title="How You Can Correct or Update the Information A&I Solutions, Inc Has">
        {/* The live page repeats section 2 here, so the sentences that should introduce this list are lost. */}
        <Review>the opening text of this section is missing. It should say how to correct, update or delete information, and introduce the list below.</Review>
        <ul>
          <li>the personal information is no longer necessary in relation to the purposes for which it was collected or otherwise processed,</li>
          <li>you withdraw consent to A&I Solutions, Inc’s possession of the information on which the processing is based and where there is no other legal ground for A&I Solutions, Inc’s retention of the information,</li>
          <li>you object to A&I Solutions, Inc’s possession of the information and there is no overriding legitimate basis for the retention</li>
          <li>the personal information has been unlawfully obtained or processed, or</li>
          <li>the personal information has to be erased for compliance with a legal obligation in the European Union or other law to which A&I Solutions, Inc is subject.</li>
        </ul>
        <p>When you update information, however, we may maintain a copy of the unrevised information in our records. Some information may remain in our records after your deletion of such information from your account. We may use any aggregated data derived from or incorporating your Personal Information after you update or delete it, but not in a manner that would identify you personally.</p>
        <p>If your individual personal information has been submitted to us by a Customer as Submitted Data and you wish to exercise any rights you may have to access, correct, amend, or delete such data, please first inquire with the Customer (or his/her organization) directly.</p>
      </LegalSection>

      <LegalSection id="commercial-messages" num={5} title="Consent to Commercial Electronic Messages">
        <p>If you provide us with an email address, you expressly consent to receiving Commercial Electronic Messages from A&I Solutions, Inc about your use of the Website, the A&I Solutions, Inc Solution and our Products. If you have any questions about A&I Solutions, Inc’s Commercial Electronic Messages, you can contact A&I Solutions, Inc at: A&I Solutions, Inc.</p>
        <p>Email: <Mail /><br />Attention: Chief Information Security Officer</p>
        <p>In addition, you may opt out of receiving Commercial Electronic Messages at any time by emailing <Mail /></p>
      </LegalSection>

      <LegalSection id="object-or-restrict" num={6} title="Rights to Object or Restrict Processing of Personal Information">
        <p>If A&I Solutions, Inc has your Personal Information as a result of your relationship with one of A&I Solutions, Inc’s customers, you should first contact that customer before contacting A&I Solutions, Inc.</p>
        <p>You may, however, at any time revoke your consent to the collection, processing and use of your Personal Information by emailing <Mail />. Upon receipt of your request, A&I Solutions, Inc will delete your personal data provided A&I Solutions, Inc may retain any data which is required for billing and accounting purposes or which is subject to legal retention requirements. In addition, if you discover any errors in data, you may contact us by emailing <Mail />. and we will correct it.</p>
        <p>You can always opt not to disclose information to us, but keep in mind some information may be needed to take advantage of product features or may be required by your relationship with one of A&I Solutions, Inc’s customers.</p>
      </LegalSection>

      <LegalSection id="international-transfers" num={7} title="Right to be informed of appropriate safeguards where Personal Information is Transferred to a Third Country or to an International Organization">
        <p>A&I Solutions, Inc enters into agreements with its customers regarding the safeguards that have been put in place to protect your Personal Information for transfer outside of Switzerland or the European Economic Area. For transfers to countries without an adequacy decision by Switzerland or the European Commission, A&I Solutions, Inc puts appropriate safeguards through contractual obligations.</p>
      </LegalSection>

      <LegalSection id="who-we-share-with" num={8} title="Who We May Share Information With">
        <p>A&I Solutions, Inc may disclose the information we collect from you to the following third parties:</p>
        <h3>Users of the A&I Solutions, Inc Solution; Public Information.</h3>
        <p>When you share information with us via the A&I Solutions, Inc Solution, A&I Solutions, Inc may share your information to other users, in accordance with the privacy settings you have chosen for your account or that are applicable to that information. To the extent you share any information to a public audience or via a publicly accessible portion of the A&I Solutions, Inc Solution such as an online customer community or forum, that information may be available to anyone who has access to that customer community or forum.</p>
        <h3>Credit Card Processing.</h3>
        <p>When you make a payment to A&I Solutions, Inc through our payment page, we may collect credit card information from you in order to properly process your payment. We do not store your credit card information on our servers and no one at A&I Solutions, Inc can access your credit card information. All credit card information that you share with us is maintained by a third-party payment processing merchant. We use industry standard encryption techniques and methods to protect all information sent to the payment processing merchants servers. Once your information reaches the payment processing merchant it resides on their server that is protected both physical and electronically.</p>
        <h3>A&I Solutions, Inc’s Solution Providers.</h3>
        <p>A&I Solutions, Inc may share your information with third-party contractors, agents, collaborators, or service providers who provide certain services to A&I Solutions, Inc or on A&I Solutions, Inc’s behalf, such as operating and supporting the A&I Solutions, Inc Solution. A&I Solutions, Inc may also request your information from a previous service provider, which we need to provide our services to you. Alternatively, A&I Solutions, Inc may pass on your information to a service provider that A&I Solutions, Inc customers have chosen to replace A&I Solutions, Inc.</p>
        <h3>Companies that Acquire A&I Solutions, Inc’s Business or Assets.</h3>
        <p>If A&I Solutions, Inc becomes involved in a merger, acquisition, sale of assets, securities offering, bankruptcy, reorganization, or dissolution or if the ownership of all or substantially all of A&I Solutions, Inc’s business relating to the A&I Solutions, Inc Solution otherwise changes, A&I Solutions, Inc may provide your information to a third party or parties in connection with the applicable transaction.</p>
        <h3>A&I Solutions, Inc’s Affiliates.</h3>
        <p>A&I Solutions, Inc may share some or all of your information with A&I Solutions, Inc’s parent company, subsidiaries and corporate affiliates, joint ventures or other companies under common control with A&I Solutions, Inc.</p>
        <h3>A&I Solutions, Inc Customers.</h3>
        <p>If A&I Solutions, Inc has received your information as part of Submitted Data, A&I Solutions, Inc may share that information, or any modifications or revisions to that information with that Customer.</p>
        <h3>Switching A&I Solutions, Inc Solution Providers.</h3>
        <p>A&I Solutions, Inc may request your information from your previous service provider, which we need to provide our services to you. Alternatively, A&I Solutions, Inc may pass on your information to a service provider that you have chosen to replace A&I Solutions, Inc.</p>
        <h3>Aggregate Information.</h3>
        <p>A&I Solutions, Inc may share information relating to our visitors and users with affiliated or unaffiliated third parties on an aggregate basis, however this information will not identify you personally.</p>
        <h3>Legal Requirements.</h3>
        <p>A&I Solutions, Inc may share your information with law enforcement, governmental agencies, or authorized third parties, in response to a request relating to a criminal investigation or alleged illegal activity or any other activity that may expose A&I Solutions, Inc, you, or any other A&I Solutions, Inc user to legal liability, or to protect A&I Solutions, Inc’s rights or property, or during emergencies when safety is at risk. A&I Solutions, Inc may also share your information in response to court orders, subpoenas, or other legal or regulatory requests, and A&I Solutions, Inc may provide access to your information to A&I Solutions, Inc’s legal counsel and other consultants in connection with actual or potential litigation.</p>
      </LegalSection>

      <LegalSection id="do-not-track" num={9} title="How We Handle “Do Not Track” Requests">
        <p>You may be able to adjust your browser settings or other settings so that “do not track” requests are sent to our websites and mobile applications. A&I Solutions, Inc does not use any tracking technology that would respond to any “do not track” requests that are sent to our services.</p>
        <p>A&I Solutions, Inc does not collect personally identifiable information about your online activities over time and across different websites when you use the A&I Solutions, Inc Solution; however, certain service providers that use Cookies may collect your personally identifiable information over time and across different websites.</p>
      </LegalSection>

      <LegalSection id="linked-sites" num={10} title="Linked Sites and A&I Solutions, Inc Solution">
        <p>A&I Solutions, Inc’s website or mobile application may, from time to time, contain links to and from the websites of our partner networks, advertisers and affiliates. If you follow a link to any of these websites, please note that these websites have their own privacy policies and that we do not accept any responsibility or liability for these policies. Please check these policies before you submit any personal data to these websites.</p>
      </LegalSection>

      <LegalSection id="data-security" num={11} title="Data Security">
        <p>A&I Solutions, Inc takes reasonable measures to protect the information you provide to A&I Solutions, Inc or submit through the A&I Solutions, Inc Solution against misuse, loss, theft, unauthorized use, disclosure, or modification.</p>
        <p>Unfortunately, the transmission of information via the internet is not completely secure. Although we will do our best to protect your personal data, we cannot guarantee the security of your data transmitted to our site; any transmission is at your own risk and your information may be disclosed to third parties in unforeseeable situations or situations that are not preventable even when commercially reasonably protections are employed, such as in the case that A&I Solutions, Inc or if the A&I Solutions, Inc Solution are subject to a hacking or other attack. Once we have received your information, we will use strict procedures and security features to try to prevent unauthorized access.</p>
      </LegalSection>

      <LegalSection id="retention" num={12} title="Retention of Your Information">
        <p>We retain information about you only for as long as it is necessary and relevant for A&I Solutions, Inc’s operations, and for A&I Solutions, Inc’s customers to work with their consumers. Information about you that is no longer necessary and relevant for A&I Solutions, Inc’s operations will be disposed of securely.</p>
        <p>A&I Solutions, Inc may also retain information collected from you to comply with the law, prevent fraud, resolve disputes, troubleshoot problems, assist with any investigation, and take other actions permitted by law or disclosed in this Privacy Policy.</p>
      </LegalSection>

      <LegalSection id="california-residents" num={13} title="Notice of Privacy Rights to California Residents">
        <p>Specific disclosures for California residents as required by the California Consumer Privacy Act and the California Privacy Rights and Enforcement Act are set out in the Schedule below titled <a href="#ccpa">“CALIFORNIA RESIDENTS – CCPA”</a>.</p>
      </LegalSection>

      <LegalSection id="eea-residents" num={14} title="Notice of Privacy Rights to Residents of the European Economic Area">
        <p>You have the right to ask us not to process your personal data for marketing purposes. We will usually inform you (before collecting your data) if we intend to use your data for such purposes or if we intend to disclose your information to any third party for such purposes. You can exercise your right to prevent such processing by checking certain boxes on the forms we use to collect your data. You can also exercise the right at any time by contacting us at <Mail />.</p>
      </LegalSection>

      <LegalSection id="contact" num={15} title="How to Contact">
        <p>If you have questions or complaints regarding A&I Solutions, Inc.’s Privacy Policy or practices, please contact A&I Solutions, Inc. at <Mail />.</p>
        <p><strong>Effective June 04, 2024</strong></p>
      </LegalSection>

      <LegalSection id="ccpa" title="CALIFORNIA RESIDENTS – CCPA">
        <p>This section contains disclosures required by the California Consumer Privacy Act (“CCPA”) and applies only to “personal information” of California residents that is subject to the CCPA.</p>
        <h3>Business and commercial purposes</h3>
        <p>The business and commercial purposes set out above are described in more detail in the section entitled <a href="#how-we-use">“HOW WE USE YOUR PERSONAL INFORMATION”</a></p>
        <h3>Exercising your CCPA rights</h3>
        <p><strong>Requests for Deletion, Right to Know, and Do Not Sell.</strong> Subject to certain exceptions, California consumers have the right to make the following requests, at no charge:</p>
        <p><strong>Deletion:</strong> the right to request deletion of the personal information that we have collected about you, subject to certain exemptions (such as where the information is used by us to detect security incidents, debugging or to comply with a legal obligation).</p>
        <p><strong>Right to Know:</strong> the right to request (not more often than twice a year) that we disclose certain information about how we have handled your personal information in the prior 12 months, including the:</p>
        <ul>
          <li>categories of personal information collected</li>
          <li>specific pieces of personal information collected</li>
          <li>categories of sources of personal information</li>
          <li>the purposes for which we use the personal information</li>
          <li>categories of third parties with whom we have shared your personal information</li>
          <li>categories of personal information that we have disclosed or sold to a third party</li>
        </ul>
        <p><strong>Do Not Sell:</strong> the right to request, absent an exception, that we stop selling your personal information (“opt-out”) except where you later provide authorization for us to do so. We will wait at least 12 months before asking you to opt back into the sale of your personal information.</p>
        <p><strong>Non-Discrimination.</strong> We will not discriminate against you for exercising any of your CCPA rights. However, many features of our Site and Services will not function without your personal information. Unless permitted by the CCPA, we will not deny you products or services, charge you a different price, or provide a different level or quality of products or services just because you exercised your rights under the CCPA.</p>
        <h3>Submitting Requests</h3>
        <p>You can exercise your CCPA rights by submitting a request to our data privacy team at <Mail />. You may also open a request using our automated response line:</p>
        <p>Toll-Free Number: <Phone /></p>
        <p>We will respond to all CCPA requests within the period of time set out by the regulation.</p>
        <p><strong>Verification.</strong> When you submit your request, we will take steps to verify your identity. We will seek to match the information in your request to the personal information we maintain about you. We will only complete your request where we are satisfied that we have verified your identity to a reasonably degree of certainty.</p>
        <p><strong>Authorized Agents.</strong> To the extent the CCPA allows California consumers to designate an authorized agent to exercise their rights under the CCPA, you must provide a signed authorization directing such agent to act on your behalf as part of your access request.</p>
        <h3>Your California Privacy Rights under California’s Shine-the-Light Law.</h3>
        <p>Under California’s “Shine the Light” law (Cal. Civ. Code § 1798.83), California residents who provide us certain personal information are entitled to request and obtain from us, free of charge, information about the personal information (if any) we have shared with third parties for their own direct marketing use. Such requests may be made once per calendar year pertaining to any relevant third-party sharing in the prior calendar year. If you are a current California resident, you may make a Request by attesting to the fact that you are a California resident and providing a current California address in the Request Details section of the form.</p>
      </LegalSection>

      <LegalSection id="google-user-data" num={16} title="Google User Data">
        <p>This section describes how Scout, operated by A&I Solutions, Inc., accesses, uses, stores, shares and deletes data from your Google Account. It supplements and, where it conflicts, overrides the general terms of this Privacy Policy.</p>
        <h3 id="what-we-access">What we access</h3>
        <p>Connecting a Google Workspace or Google account to Scout is optional. We access nothing until you complete Google&apos;s consent screen, and we request only the scopes required by the connector you enable:</p>
        <ul>
          <li><strong>Gmail:</strong> Read message metadata and content; send mail on your behalf; modify labels and message state.</li>
          <li><strong>Google Drive:</strong> Read, create, move, copy, share and trash files and folders, including files in Shared Drives.</li>
          <li><strong>Calendar:</strong> Read and create calendar events.</li>
          <li><strong>Sheets:</strong> Read and write spreadsheet cells.</li>
          <li><strong>Google Chat:</strong> Read and send messages; list and create spaces; manage memberships.</li>
          <li><strong>Tasks:</strong> Read and write task lists and tasks.</li>
          <li><strong>Forms:</strong> Read form structure and form responses.</li>
          <li><strong>Contacts:</strong> Read contact records.</li>
        </ul>
        <h3 id="how-we-use-google-data">How we use it</h3>
        <p>We use Google user data solely to carry out the specific actions that you, or an AI agent you have configured, explicitly request — for example retrieving a message you asked about, creating a calendar event you requested, or appending rows to a spreadsheet you named.</p>
        <p>We do not use Google user data for advertising or marketing. We do not sell, rent or trade it. We do not use it to train, retrain or improve generalized or foundation AI/ML models.</p>
        <h3 id="store-and-retain">How we store and retain it</h3>
        <p>We store the OAuth access and refresh tokens issued by Google, encrypted at rest. We do not maintain a copy, index or warehouse of your Gmail, Drive, Calendar, Chat, Tasks, Forms or Contacts content. Content is retrieved from Google&apos;s APIs at the moment of a request and is not cached by Scout.</p>
        <p>Where content you requested appears in an agent conversation, that conversation transcript is retained in your Scout workspace so you can review it, and is deleted when you delete the conversation or your account.</p>
        <h3 id="who-we-share-google-data-with">Who we share it with</h3>
        <p>To deliver the features you request, Google user data may be transmitted to: (a) our cloud hosting provider, Amazon Web Services, and (b) the large language model provider that services your request. These providers act as our processors under contract, are prohibited from using the data for their own purposes, and are prohibited from using it to train their models.</p>
        <p>We otherwise disclose Google user data only where necessary to comply with applicable law, to investigate abuse or a security incident, or in connection with a merger or acquisition, in which case we will provide notice before any transfer.</p>
        <h3 id="human-access">Human access</h3>
        <p>No A&I Solutions personnel read your Google user data except: with your explicit prior consent, such as when you request support; where necessary for security purposes such as investigating abuse; to comply with applicable law; or where the data has been aggregated and anonymized.</p>
        <h3 id="revoking-access">Revoking access and deletion</h3>
        <p>You may disconnect Scout at any time from your Scout connector settings, or at <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer">https://myaccount.google.com/permissions</a>. Disconnecting immediately deletes the stored OAuth tokens and revokes Scout&apos;s ability to reach your Google data.</p>
        <h3 id="limited-use">Limited Use</h3>
        <p>Scout&apos;s use and transfer of information received from Google APIs to any other app will adhere to the Google API Services User Data Policy, including the Limited Use requirements.</p>
      </LegalSection>
    </LegalPage>
  );
}
