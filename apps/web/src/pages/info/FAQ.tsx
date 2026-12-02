import { Link } from "react-router";
import { Doc } from "../../features/info/components/Doc";

export const FAQ = () => (
  <Doc title="FAQ" heading="Common questions" sections={[
    ["Is it really free?", <p key="1">Yes. There are no paid plans.</p>],
    ["How accurate is the information?", <p key="2">Each page lists official sources. Pages marked as still being checked have not completed our review yet. Always confirm on the official website before applying. See <Link className="link" to="/sources">how we check data</Link>.</p>],
    ["Why must I log in to save?", <p key="3">So your Wishlist stays with you on any phone. You can read everything without an account.</p>],
    ["Can I change my stream later?", <p key="5">Often yes, but some routes need extra subjects. Check <Link className="link" to="/switch-streams">Switch Streams</Link> and confirm with your board.</p>],
    ["The site feels slow on my phone", <p key="6">Turn on Lite mode from the footer. It switches off 3D.</p>],
  ]} />
);
