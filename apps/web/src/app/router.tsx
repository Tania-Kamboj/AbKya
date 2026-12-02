// Every page address (URL) of the website is listed in this file.
import { createBrowserRouter } from "react-router";
import { Page } from "../components/layout/Page";
import { LoadError } from "../components/ui/states";
import { After10th } from "../pages/after-10th/After10th";
import { After12th } from "../pages/after-12th/After12th";
import { CategoryPage } from "../pages/after-12th/CategoryPage";
import { Graduation } from "../pages/after-12th/Graduation";
import { StreamHub } from "../pages/after-12th/StreamHub";
import { StreamList } from "../pages/after-12th/StreamList";
import { ForgotPassword } from "../pages/auth/ForgotPassword";
import { Login } from "../pages/auth/Login";
import { Register } from "../pages/auth/Register";
import { ResetPassword } from "../pages/auth/ResetPassword";
import { CollegeDetail } from "../pages/colleges/CollegeDetail";
import { DegreeColleges } from "../pages/colleges/DegreeColleges";
import { Detail } from "../pages/details/Detail";
import { LateralDegree } from "../pages/details/LateralDegree";
import { LateralEntry } from "../pages/details/LateralEntry";
import { NotFound } from "../pages/errors/NotFound";
import { Landing } from "../pages/home/Landing";
import { About } from "../pages/info/About";
import { Contact } from "../pages/info/Contact";
import { Disclaimer } from "../pages/info/Disclaimer";
import { FAQ } from "../pages/info/FAQ";
import { Privacy } from "../pages/info/Privacy";
import { Sources } from "../pages/info/Sources";
import { Terms } from "../pages/info/Terms";
import { PersonalInfo } from "../pages/profile/PersonalInfo";
import { ProfileLayout } from "../pages/profile/ProfileLayout";
import { Security } from "../pages/profile/Security";
import { Support } from "../pages/profile/Support";
import { Wishlist } from "../pages/profile/Wishlist";
import { SearchPage } from "../pages/search/SearchPage";
import { SwitchStreams } from "../pages/switch-streams/SwitchStreams";
import { RootLayout } from "./RootLayout";

const crashed = <Page title="Something broke"><LoadError error={new Error("This page hit a problem.")} retry={() => window.location.reload()} /></Page>;

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    errorElement: <div className="p-8"><p>Something went wrong.</p><a className="link" href="/">Go home</a></div>,
    children: [
      {
        errorElement: crashed,
        children: [
          { path: "/", element: <Landing /> },
          { path: "/after-10th", element: <After10th /> },
          { path: "/after-10th/streams/:slug", element: <Detail key="stream" type="stream" /> },
          { path: "/after-12th", element: <After12th /> },
          { path: "/after-12th/:stream", element: <StreamHub /> },
          { path: "/after-12th/:stream/exams", element: <StreamList key="exams" kind="exams" /> },
          { path: "/after-12th/:stream/diplomas", element: <StreamList key="diplomas" kind="diplomas" /> },
          { path: "/after-12th/:stream/graduation", element: <Graduation /> },
          { path: "/after-12th/:stream/graduation/:category", element: <CategoryPage /> },
          { path: "/degrees/:slug", element: <Detail key="degree" type="degree" /> },
          { path: "/diplomas/:slug", element: <Detail key="diploma" type="diploma" /> },
          { path: "/diplomas/:slug/lateral-entry", element: <LateralEntry /> },
          { path: "/diplomas/:slug/lateral-entry/:degreeSlug", element: <LateralDegree /> },
          { path: "/degrees/:slug/colleges", element: <DegreeColleges /> },
          { path: "/degrees/:slug/colleges/:college", element: <CollegeDetail /> },
          { path: "/exams/:slug", element: <Detail key="exam" type="exam" /> },
          { path: "/switch-streams", element: <SwitchStreams /> },
          { path: "/search", element: <SearchPage /> },
          { path: "/login", element: <Login /> },
          { path: "/register", element: <Register /> },
          { path: "/forgot-password", element: <ForgotPassword /> },
          { path: "/reset-password/:token", element: <ResetPassword /> },
          {
            path: "/profile",
            element: <ProfileLayout />,
            children: [
              { index: true, element: <PersonalInfo /> },
              { path: "wishlist", element: <Wishlist /> },
              { path: "support", element: <Support /> },
              { path: "security", element: <Security /> },
            ],
          },
          { path: "/about", element: <About /> },
          { path: "/contact", element: <Contact /> },
          { path: "/faq", element: <FAQ /> },
          { path: "/sources", element: <Sources /> },
          { path: "/privacy", element: <Privacy /> },
          { path: "/terms", element: <Terms /> },
          { path: "/disclaimer", element: <Disclaimer /> },
          { path: "*", element: <NotFound /> },
        ],
      },
    ],
  },
]);
