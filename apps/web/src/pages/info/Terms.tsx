import { Doc, List, n } from "../../features/info/components/Doc";

export const Terms = () => (
  <Doc title="Terms of Service" heading="Terms of Service" sections={[
    ["The service", <p key="1">{n} gives free general information about education and careers in India. It is not personal counselling and does not guarantee admission, a job or any result.</p>],
    ["Check before you act", <p key="2">Rules, fees and dates change. You are responsible for confirming them on official websites.</p>],
    ["Your account", <p key="3">Give correct details and keep your password private. If you are under 18, please use the site with your parent or guardian's knowledge.</p>],
    ["Fair use", <List key="4" items={["Do not try to break, overload or get unauthorised access to the service.", "Do not send spam or abusive messages through our forms.", "Do not copy the site in bulk to republish it."]} />],
    ["Ending accounts", <p key="5">You may delete your account at any time. We may suspend accounts that misuse the service.</p>],
    ["Law", <p key="6">These terms are governed by the laws of India.</p>],
  ]} />
);
