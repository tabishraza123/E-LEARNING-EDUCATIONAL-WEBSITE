import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import AppNavbar from "./components/landing-page/AppNavbar";
import CreativeBanner from "./components/landing-page/Banner";
import Benefits from "./components/landing-page/Benefits";
import OurCourses from "./components/landing-page/Our-Courses";
import Testimonials from "./components/landing-page/Testimonials";
import Pricing from "./components/landing-page/Pricing";
import FAQSection from "./components/landing-page/FAQ";
import Footer from "./components/landing-page/footer";
import YouTubeVideoWithThumbnail from "./components/landing-page/work";
import CoursesPage from "./components/Courses-Page/courses-page";
import CourseDetail from "./components/Courses-Page/CourseDetail";
import SignupPage from "./components/pages/signup-Page/SignupPage";
import LoginPage from "./components/pages/Login-Page/LoginPage";
import ContactPage from "./components/pages/Contact-page/ContactForm";
import CurriculumSection from "./components/Courses-Details-Page/CurriculumSection";
// import CoursesDetailBanner from "./components/Courses-Details-Page/CoursesDetailBanner";
// import WorkspaceScene from "./components/Courses-Details-Page/WorkspaceScene";


function Home() {
  return (
    <>
      <CreativeBanner />
      <YouTubeVideoWithThumbnail />
      <Benefits />
      <OurCourses />
      <Testimonials />
      <Pricing />
      <FAQSection />
    </>
  );
}

function App() {
  return (
    <Router>
      <AppNavbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/courses/:slug" element={<CourseDetail />} />
        <Route path="/CurriculumSection" element={<CurriculumSection />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/aboutPage" element={<aboutPage />} />
        {/* <Route path="/CoursesDetailBanner" element={<CoursesDetailBanner />} />
        <Route path="/WorkspaceScene" element={<WorkspaceScene />} /> */}
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
