import { useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import HowItWorks from "./pages/HowItWorks";
import BookUs from "./pages/BookUs";
import Contact from "./pages/Contact";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { ThemeProvider } from "./context/ThemeContext";

// This layout includes the Header and Footer for all public-facing pages
const MainLayout = () => (
   <>
      <Header />
      <main>
         <Outlet /> {/* Child routes will render here */}
      </main>
      <Footer />
   </>
);

function App() {
   const [count, setCount] = useState(0);

   return (
      <ThemeProvider>
         <BrowserRouter>
            <Routes>
               {/* Public Routes */}
               <Route path="/" element={<MainLayout />}>
                  <Route index element={<Home />} />
                  <Route path="about" element={<About />} />
                  <Route path="howitworks" element={<HowItWorks />} />
                  <Route path="bookus" element={<BookUs />} />
                  <Route path="contact" element={<Contact />} />
                  {/* <Route path="login" element={<Login />} />
                  <Route path="cart" element={<Cart />} />
                  <Route path="orders" element={<Orders />} />
                  <Route path="orders/:id" element={<OrderDetails />} /> */}
               </Route>

               {/* Admin Routes */}
               {/* <Route path="/admin/login" element={<AdminLogin />} />
               <Route path="/admin" element={<AdminLayout />}>
                  <Route path="dashboard" element={<AdminDashboard />} />
                  <Route path="menu" element={<AdminMenu />} />
                  <Route path="orders" element={<AdminOrders />} />
               </Route> */}
            </Routes>
         </BrowserRouter>
      </ThemeProvider>
   );
}

export default App;
