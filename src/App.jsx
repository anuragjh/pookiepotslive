import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ResetPassword from "./pages/ResetPassword.jsx";

import Home from "./pages/Home.jsx";
import Shop from "./pages/Shop.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import AboutUs from "./pages/aboutUs.jsx";
import Faqs from "./pages/faqs.jsx";
import CreateAccount from "./pages/createAccount.jsx";
import Support from "./pages/support.jsx";
import ProductPage from "./pages/ProductPage.jsx";
import Thankyou from "./pages/Thankyou.jsx";
import SuccessCreateAccount from "./pages/SuccessCreateAccount.jsx";
import NotFound from "./pages/NotFound.jsx";

function App() {
    return (
        <BrowserRouter>
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/aboutus" element={<AboutUs />} />
                <Route path="/faqs" element={<Faqs />} />
                <Route path="/createaccount" element={<CreateAccount />} />
                <Route path="/support" element={<Support />} />
                <Route path="/product/:name" element={<ProductPage />} />
                <Route path="/thanks" element={<Thankyou />} />
                <Route path="/successCreateAccount" element={<SuccessCreateAccount />} />
                <Route path="/reset-password" element={<ResetPassword />} />

                <Route path="*" element={<NotFound />} />
            </Routes>

            <Footer />
        </BrowserRouter>
    );
}

export default App;