import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import Footer from "../../components/Footer/Footer";
import Navbar from "../../components/Navbar/Navbar";
import CartDrawer from "../../components/CartDrawer/CartDrawer";
import ScrollToTop from "../../components/ScrollToTop/ScrollToTop";


const MainLayout = () => {
    const { pathname } = useLocation();

    // Reset scroll to top whenever the route changes
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">
                <Outlet />
            </main>
            <Footer />
            <CartDrawer />
            <ScrollToTop />
        </div>
    );
};

export default MainLayout;