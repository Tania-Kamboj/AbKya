import { Link } from "react-router";
import { Doc, List } from "../../features/info/components/Doc";

export const Privacy = () => (
  <Doc title="Privacy Policy" heading="Privacy Policy" intro="Short version: we collect very little, we never sell it, and you can delete it." sections={[
    ["What we collect", <List key="1" items={["Account: your name, email and a scrambled (hashed) form of your password.", "Optional profile: class, stream, state, city or village.", "What you save, and the feedback or contact messages you send.", "Short-lived counters linked to your IP address or email, to block abuse."]} />],
    ["Why", <p key="2">To log you in, keep your Wishlist, answer you and protect the service. Nothing else.</p>],
    ["Cookies and storage", <p key="3">One login cookie that scripts cannot read. Your device also remembers your theme, Lite mode choice and an option you tried to save before logging in. No advertising or tracking cookies.</p>],
    ["Who else processes it", <p key="4">The hosting, database and email companies that run the service for us, and a human-check service on some forms. We do not sell or share data for marketing.</p>],
    ["How long", <p key="6">Until you delete your account. Deleting removes your profile, Wishlist and feedback. Contact messages are kept only as long as needed to answer them.</p>],
    ["Your rights", <p key="7">See and correct your details in your profile, download your data and delete your account under <Link className="link" to="/profile/security">Account security</Link>. For any privacy request or complaint, use the <Link className="link" to="/contact">contact page</Link> with the subject “Privacy”.</p>],
    ["Changes", <p key="8">If this policy changes in an important way, we will say so on the site.</p>],
  ]} />
);
