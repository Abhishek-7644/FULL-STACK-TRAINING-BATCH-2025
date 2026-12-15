import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Home from '../pages/Home/Home';
import Home2 from '../pages/Home/Home2';
import Home3 from '../pages/Home/Home3';
import Home4 from '../pages/Home/Home4';
import About from '../pages/About/About';
import Shop from '../pages/Shop/Shop';
import ShopGrid from '../pages/Shop/ShopGrid';
import ShopLeftSidebar from '../pages/Shop/ShopLeftSidebar';
import ShopRightSidebar from '../pages/Shop/ShopRightSidebar';
import ProductDetails from '../pages/Product/ProductDetails';
import Blog from '../pages/Blog/Blog';
import BlogGrid from '../pages/Blog/BlogGrid';
import BlogLeftSidebar from '../pages/Blog/BlogLeftSidebar';
import BlogRightSidebar from '../pages/Blog/BlogRightSidebar';
import BlogDetails from '../pages/Blog/BlogDetails';
import Portfolio from '../pages/Portfolio/Portfolio';
import Portfolio2 from '../pages/Portfolio/Portfolio2';
import PortfolioDetails from '../pages/Portfolio/PortfolioDetails';
import Account from '../pages/Account/Account';
import Login from '../pages/Account/Login';
import Register from '../pages/Account/Register';
import Cart from '../pages/Shopping/Cart';
import Checkout from '../pages/Shopping/Checkout';
import Wishlist from '../pages/Shopping/Wishlist';
import Contact from '../pages/Other/Contact';
import FAQ from '../pages/Other/FAQ';
import History from '../pages/Other/History';
import Locations from '../pages/Other/Locations';
import OrderTracking from '../pages/Other/OrderTracking';
import ComingSoon from '../pages/Other/ComingSoon';
import NotFound from '../pages/Other/NotFound';
export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="index-2" element={<Home2 />} />
        <Route path="index-3" element={<Home3 />} />
        <Route path="index-4" element={<Home4 />} />
        <Route path="about" element={<About />} />
        <Route path="shop" element={<Shop />} />
        <Route path="shop-grid" element={<ShopGrid />} />
        <Route path="shop-left-sidebar" element={<ShopLeftSidebar />} />
        <Route path="shop-right-sidebar" element={<ShopRightSidebar />} />
        <Route path="product-details" element={<ProductDetails />} />
        <Route path="product-details/:id" element={<ProductDetails />} />
        <Route path="shop-details" element={<ProductDetails />} />
        <Route path="blog" element={<Blog />} />
        <Route path="news" element={<Blog />} />
        <Route path="blog-grid" element={<BlogGrid />} />
        <Route path="news-grid" element={<BlogGrid />} />
        <Route path="blog-left-sidebar" element={<BlogLeftSidebar />} />
        <Route path="news-left-sidebar" element={<BlogLeftSidebar />} />
        <Route path="blog-right-sidebar" element={<BlogRightSidebar />} />
        <Route path="news-right-sidebar" element={<BlogRightSidebar />} />
        <Route path="blog-details" element={<BlogDetails />} />
        <Route path="news-details" element={<BlogDetails />} />
        <Route path="portfolio" element={<Portfolio />} />
        <Route path="portfolio-2" element={<Portfolio2 />} />
        <Route path="portfolio-details" element={<PortfolioDetails />} />
        <Route path="account" element={<Account />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="cart" element={<Cart />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="wishlist" element={<Wishlist />} />
        <Route path="contact" element={<Contact />} />
        <Route path="faq" element={<FAQ />} />
        <Route path="history" element={<History />} />
        <Route path="locations" element={<Locations />} />
        <Route path="order-tracking" element={<OrderTracking />} />
        <Route path="coming-soon" element={<ComingSoon />} />
        <Route path="404" element={<NotFound />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
