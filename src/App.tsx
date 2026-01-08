import { BrowserRouter as Router, Routes, Route } from "react-router";
import SignIn from "./pages/AuthPages/SignIn";
import SignUp from "./pages/AuthPages/SignUp";
import NotFound from "./pages/OtherPage/NotFound";
import UserProfiles from "./pages/UserProfiles";
import Videos from "./pages/UiElements/Videos";
import Images from "./pages/UiElements/Images";
import Alerts from "./pages/UiElements/Alerts";
import Badges from "./pages/UiElements/Badges";
import Avatars from "./pages/UiElements/Avatars";
import Buttons from "./pages/UiElements/Buttons";
// import LineChart from "./pages/Charts/LineChart";
// import BarChart from "./pages/Charts/BarChart";
import Calendar from "./pages/Calendar";
import BasicTables from "./pages/Tables/BasicTables";
// import FormElements from "./pages/Forms/FormElements";
import Blank from "./pages/Blank";
import AppLayout from "./layout/AppLayout";
import { ScrollToTop } from "./components/common/ScrollToTop"; import WhatsAppSetup from "./pages/Dashboard/WhatsApp Chatbot";
import WebsiteLiveChatbot from "./pages/Dashboard/Website Live Chatbot";
import CustomeChatbot from "./pages/Dashboard/Custome Chatbot";
import IndexNew from "./Chatboat/pages/IndexNew";
import VoiceChatbot from "./pages/Dashboard/Voice Chatbot";
import ContactUs from "./Chatboat/components/ContactUs";
import ServicesCh from "./Chatboat/components/ServicesCh";
import TermsAndConditions from "./Chatboat/components/TermsAndConditions";
import PrivacyPolicy from "./Chatboat/components/PrivacyPolicy";
import Home from "./pages/Dashboard/Home";
import HowItWorks from "./Chatboat/components/HowItWorks";
import FAQCh from "./Chatboat/components/FAQCh"
import FeaturesCh from "./Chatboat/components/FeaturesCh"
import Testimonials from "./Chatboat/components/Testimonials";
import PricingCh from "./Chatboat/components/PricingCh"
import UserLayout from "./layout/UserLayout";
// import React = ("react");

export default function App() {
  return (
    <>
      <Router>
        <ScrollToTop />
        <Routes>
          {/* Dashboard Layout */}



          <Route element={<UserLayout />}>

            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/faq" element={<FAQCh />} />
            <Route path="features" element={<FeaturesCh />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/pricing" element={<PricingCh />} />
            
          {/* <Route path="/contact" element={<ContactUs />} /> */}
          <Route path="/services" element={<ServicesCh />} />
          <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
             <Route index path="/" element={<IndexNew />} />


          </Route>







          <Route element={<AppLayout />}>


            {/* Tables */}
            {/* <Route path="/basic-tables" element={<BasicTables />} /> */}

            {/* Ui Elements */}
            {/* <Route path="/alerts" element={<Alerts />} />
            <Route path="/avatars" element={<Avatars />} />
            <Route path="/badge" element={<Badges />} />
            <Route path="/buttons" element={<Buttons />} />
            <Route path="/images" element={<Images />} />
            <Route path="/videos" element={<Videos />} /> */}



            <Route path="/admin" element={<Home />} />

            <Route path="/whatsapp-setup" element={<WhatsAppSetup />} />
            <Route path="/whatsapplive-setup" element={<WebsiteLiveChatbot />} />
            <Route path="/customechatbot-setup" element={<CustomeChatbot />} />
            <Route path="/voicechatbot-setup" element={<VoiceChatbot />} />



          </Route>

          {/* Auth Layout */}
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />

          {/* Fallback Route */}
          <Route path="*" element={<NotFound />} />



          {/* <Route path="/chatboat-landingpage" element={<IndexNew />} /> */}



        </Routes>
      </Router>
    </>
  );
}
