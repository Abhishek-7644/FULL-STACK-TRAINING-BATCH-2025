

// // import { useState } from 'react';
// // import { Link } from 'react-router-dom';
import { useCart } from '../../context/useCart.js';
import { getProductImage } from '../../data/fiamaImages';

// // import {
// //   Navbar,
// //   Nav,
// //   NavDropdown,
// //   Offcanvas,
// //   Accordion,
// //   Button,
// // } from 'react-bootstrap';

// // import {
// //   FiShoppingBag,
// //   FiMenu,
// //   FiChevronDown,
// //   FiChevronRight,
// //   FiX,
// //   FiHeart,
// // } from 'react-icons/fi';

// // const menuItems = [
// //   {
// //     name: 'Home',
// //     href: '/',
// //     children: [
// //       { name: 'Home Style 1', href: '/' },
// //       { name: 'Home Style 2', href: '/index-2' },
// //       { name: 'Home Style 3', href: '/index-3' },
// //       { name: 'Home Style 4', href: '/index-4' },
// //     ],
// //   },
// //   {
// //     name: 'Pages',
// //     href: '/about',
// //     megaMenu: true,
// //   },
// //   {
// //     name: 'Shop',
// //     href: '/shop',
// //     children: [
// //       { name: 'Shop Standard', href: '/shop' },
// //       { name: 'Shop Grid', href: '/shop-grid' },
// //       { name: 'Shop Left Sidebar', href: '/shop-left-sidebar' },
// //       { name: 'Shop Right Sidebar', href: '/shop-right-sidebar' },
// //       { name: 'Shop Details', href: '/shop-details' },
// //       {
// //         name: 'Other Pages',
// //         children: [
// //           { name: 'Cart', href: '/cart' },
// //           { name: 'Wishlist', href: '/wishlist' },
// //           { name: 'Order Tracking', href: '/order-tracking' },
// //           { name: 'Sign In', href: '/login' },
// //           { name: 'Register', href: '/register' },
// //         ],
// //       },
// //     ],
// //   },
// //   {
// //     name: 'Portfolio',
// //     href: '/portfolio',
// //     children: [
// //       { name: 'Portfolio', href: '/portfolio' },
// //       { name: 'Portfolio 02', href: '/portfolio-2' },
// //       { name: 'Portfolio Details', href: '/portfolio-details' },
// //     ],
// //   },
// //   {
// //     name: 'News',
// //     href: '/blog',
// //     children: [
// //       { name: 'News Standard', href: '/blog' },
// //       { name: 'News Grid', href: '/blog-grid' },
// //       { name: 'News Left Sidebar', href: '/blog-left-sidebar' },
// //       { name: 'News Right Sidebar', href: '/blog-right-sidebar' },
// //       { name: 'News Details', href: '/blog-details' },
// //     ],
// //   },
// //   {
// //     name: 'Contact',
// //     href: '/contact',
// //   },
// // ];

// // const pagesColumns = [
// //   {
// //     heading: 'Inner Pages',
// //     links: [
// //       { name: 'About Us', href: '/about' },
// //       { name: 'Portfolio', href: '/portfolio' },
// //       { name: 'Portfolio - 02', href: '/portfolio-2' },
// //       { name: 'Portfolio Details', href: '/portfolio-details' },
// //       { name: 'FAQ', href: '/faq' },
// //     ],
// //   },
// //   {
// //     heading: 'Inner Pages',
// //     links: [
// //       { name: 'Google Map Locations', href: '/locations' },
// //       { name: '404', href: '/404' },
// //       { name: 'Contact', href: '/contact' },
// //       { name: 'Coming Soon', href: '/coming-soon' },
// //     ],
// //   },
// //   {
// //     heading: 'Shop Pages',
// //     links: [
// //       { name: 'Shop', href: '/shop' },
// //       { name: 'Shop Grid', href: '/shop-grid' },
// //       { name: 'Shop Left sidebar', href: '/shop-left-sidebar' },
// //       { name: 'Shop right sidebar', href: '/shop-right-sidebar' },
// //       { name: 'Shop details', href: '/shop-details' },
// //     ],
// //   },
// //   {
// //     heading: 'Blog Pages',
// //     links: [
// //       { name: 'News', href: '/blog' },
// //       { name: 'News Grid', href: '/blog-grid' },
// //       { name: 'News Left sidebar', href: '/blog-left-sidebar' },
// //       { name: 'News Right sidebar', href: '/blog-right-sidebar' },
// //       { name: 'News details', href: '/blog-details' },
// //     ],
// //   },
// // ];

// // export default function Header() {
// //   const [mobileOpen, setMobileOpen] = useState(false);


// //   const closePanels = () => {
// //     setMobileOpen(false);
// //   };

// //   return (
// //     <>
// //       <header className="ltn__header-area ltn__header-3 section-bg-6 fiama-custom-header">

// //         <div className="ltn__header-middle-area fiama-header-top">
// //           <div className="container">
// //             <div className="row align-items-center">

// //               <div className="col">
// //                 <div className="site-logo">
// //                   <Link to="/">
// //                     <img
// //                       src="/assets/img/logo.png"
// //                       alt="Fiama Flower Shop"
// //                     />
// //                   </Link>
// //                 </div>
// //               </div>

// //               <div className="col">
// //                 <div className="ltn__header-options fiama-header-actions">

// //                   <Link
// //                     to="/cart"
// //                     className="header-cart-button"
// //                     aria-label="Shopping Cart"
// //                   >
// //                     <FiShoppingBag aria-hidden="true" />
// //                     <span>Cart</span>
// //                   </Link>

// //                   <Link
// //                     to="/wishlist"
// //                     className="header-wishlist-button"
// //                     aria-label="Wishlist"
// //                   >
// //                     <FiHeart aria-hidden="true" />
// //                   </Link>

// //                   <Navbar.Toggle
// //                     aria-controls="mobile-navigation"
// //                     className="d-lg-none"
// //                     onClick={() => setMobileOpen(true)}
// //                     aria-label="Open menu"
// //                   >
// //                     <FiMenu aria-hidden="true" />
// //                   </Navbar.Toggle>

// //                 </div>
// //               </div>
// //             </div>
// //           </div>
// //         </div>

// //         <div className="ltn__header-bottom-area d-none d-lg-block">
// //           <div className="container">
// //             <Navbar expand="lg" className="ltn__main-menu p-0">
// //               <Navbar.Collapse>
// //                 <Nav className="mx-auto align-items-lg-center">

// //                   {menuItems.map((item) => {

// //                     if (item.megaMenu) {
// //                       return (
// //                         <NavDropdown
// //                           key={item.name}
// //                           title={
// //                             <span className="d-inline-flex align-items-center gap-1">
// //                               {item.name}
// //                               <FiChevronDown />
// //                             </span>
// //                           }
// //                           id="desktop-pages-mega-menu"
// //                           className="menu-item-has-children fiama-mega-dropdown"
// //                         >
// //                           <div className="fiama-pages-mega-grid">
// //                             {pagesColumns.map((column, index) => (
// //                               <div
// //                                 className="fiama-pages-mega-column"
// //                                 key={`${column.heading}-${index}`}
// //                               >
// //                                 <div className="fiama-pages-mega-heading">
// //                                   {column.heading}
// //                                 </div>

// //                                 {column.links.map((link) => (
// //                                   <Link
// //                                     key={link.href}
// //                                     to={link.href}
// //                                     className="fiama-pages-mega-link"
// //                                   >
// //                                     {link.name}
// //                                   </Link>
// //                                 ))}
// //                               </div>
// //                             ))}
// //                           </div>
// //                         </NavDropdown>
// //                       );
// //                     }

// //                     if (item.children) {
// //                       return (
// //                         <NavDropdown
// //                           key={item.name}
// //                           title={
// //                             <span className="d-inline-flex align-items-center gap-1">
// //                               {item.name}
// //                               <FiChevronDown />
// //                             </span>
// //                           }
// //                           id={`desktop-${item.name.toLowerCase()}-dropdown`}
// //                           className="menu-item-has-children"
// //                         >
// //                           {item.children.map((child, index) => {

// //                             if (child.children) {
// //                               return (
// //                                 <div
// //                                   key={child.name}
// //                                   className="fiama-nested-dropdown"
// //                                 >
// //                                   <div
// //                                     className="fiama-nested-dropdown-trigger"
// //                                     tabIndex={0}
// //                                   >
// //                                     <span>{child.name}</span>
// //                                     <FiChevronRight />
// //                                   </div>

// //                                   <div className="fiama-nested-dropdown-menu">
// //                                     {child.children.map((nested) => (
// //                                       <NavDropdown.Item
// //                                         key={nested.href}
// //                                         as={Link}
// //                                         to={nested.href}
// //                                       >
// //                                         {nested.name}
// //                                       </NavDropdown.Item>
// //                                     ))}
// //                                   </div>
// //                                 </div>
// //                               );
// //                             }

// //                             return (
// //                               <NavDropdown.Item
// //                                 key={child.href || index}
// //                                 as={Link}
// //                                 to={child.href}
// //                               >
// //                                 {child.name}
// //                               </NavDropdown.Item>
// //                             );
// //                           })}
// //                         </NavDropdown>
// //                       );
// //                     }

// //                     return (
// //                       <Nav.Link
// //                         key={item.name}
// //                         as={Link}
// //                         to={item.href}
// //                       >
// //                         {item.name}
// //                       </Nav.Link>
// //                     );
// //                   })}

// //                 </Nav>
// //               </Navbar.Collapse>
// //             </Navbar>
// //           </div>
// //         </div>
// //       </header>

// //       <Offcanvas
// //         show={mobileOpen}
// //         onHide={() => setMobileOpen(false)}
// //         placement="start"
// //         className="ltn__utilize ltn__utilize-mobile-menu"
// //       >
// //         <Offcanvas.Header>
// //           <Offcanvas.Title>Menu</Offcanvas.Title>

// //           <Button
// //             variant="link"
// //             className="p-0 border-0"
// //             onClick={() => setMobileOpen(false)}
// //             aria-label="Close menu"
// //           >
// //             <FiX />
// //           </Button>
// //         </Offcanvas.Header>

// //         <Offcanvas.Body>
// //           <Accordion flush>
// //             {menuItems.map((item, index) => {

// //               const children = item.megaMenu
// //                 ? pagesColumns.flatMap((column) => column.links)
// //                 : item.children;

// //               return (
// //                 <Accordion.Item
// //                   eventKey={String(index)}
// //                   key={item.name}
// //                 >
// //                   {children ? (
// //                     <>
// //                       <Accordion.Header>
// //                         <span className="d-inline-flex align-items-center gap-2">
// //                           {item.name}
// //                           <FiChevronDown />
// //                         </span>
// //                       </Accordion.Header>

// //                       <Accordion.Body>
// //                         <ul className="list-unstyled mb-0">
// //                           {children.map((child, childIndex) => (
// //                             <li
// //                               key={`${child.name}-${childIndex}`}
// //                               className="py-2"
// //                             >
// //                               {child.children ? (
// //                                 <div className="fiama-mobile-other-pages">
// //                                   <strong className="d-block mb-2">
// //                                     {child.name}
// //                                   </strong>

// //                                   <ul className="list-unstyled ps-3 mb-0">
// //                                     {child.children.map((nested) => (
// //                                       <li
// //                                         key={nested.href}
// //                                         className="py-2"
// //                                       >
// //                                         <Link
// //                                           to={nested.href}
// //                                           onClick={closePanels}
// //                                         >
// //                                           {nested.name}
// //                                         </Link>
// //                                       </li>
// //                                     ))}
// //                                   </ul>
// //                                 </div>
// //                               ) : (
// //                                 <Link
// //                                   to={child.href}
// //                                   onClick={closePanels}
// //                                 >
// //                                   {child.name}
// //                                 </Link>
// //                               )}
// //                             </li>
// //                           ))}
// //                         </ul>
// //                       </Accordion.Body>
// //                     </>
// //                   ) : (
// //                     <Accordion.Header>
// //                       <Link
// //                         to={item.href}
// //                         onClick={closePanels}
// //                         className="d-inline-flex align-items-center gap-2"
// //                       >
// //                         {item.name}
// //                         <FiChevronRight />
// //                       </Link>
// //                     </Accordion.Header>
// //                   )}
// //                 </Accordion.Item>
// //               );
// //             })}
// //           </Accordion>
// //         </Offcanvas.Body>
// //       </Offcanvas>
// //     </>
// //   );
// // }






















// // import { useState } from 'react';
// // import { Link } from 'react-router-dom';

// // import {
// //   Navbar,
// //   Nav,
// //   NavDropdown,
// //   Offcanvas,
// //   Accordion,
// //   Button,
// // } from 'react-bootstrap';

// // import {
// //   FiShoppingBag,
// //   FiMenu,
// //   FiChevronDown,
// //   FiChevronRight,
// //   FiX,
// //   FiHeart,
// // } from 'react-icons/fi';

// // // ==============================
// // // HEADER MENU ITEMS
// // // ==============================

// // const menuItems = [
// //   {
// //     name: 'Home',
// //     href: '/',
// //     children: [
// //       { name: 'Home Style 1', href: '/' },
// //       { name: 'Home Style 2', href: '/index-2' },
// //       { name: 'Home Style 3', href: '/index-3' },
// //       { name: 'Home Style 4', href: '/index-4' },
// //     ],
// //   },
// //   {
// //     name: 'Pages',
// //     href: '/about',
// //     megaMenu: true,
// //   },
// //   {
// //     name: 'Shop',
// //     href: '/shop',
// //     children: [
// //       { name: 'Shop Standard', href: '/shop' },
// //       { name: 'Shop Grid', href: '/shop-grid' },
// //       { name: 'Shop Left Sidebar', href: '/shop-left-sidebar' },
// //       { name: 'Shop Right Sidebar', href: '/shop-right-sidebar' },
// //       { name: 'Shop Details', href: '/shop-details' },
// //       {
// //         name: 'Other Pages',
// //         children: [
// //           { name: 'Cart', href: '/cart' },
// //           { name: 'Wishlist', href: '/wishlist' },
// //           { name: 'Order Tracking', href: '/order-tracking' },
// //           { name: 'Sign In', href: '/login' },
// //           { name: 'Register', href: '/register' },
// //         ],
// //       },
// //     ],
// //   },
// //   {
// //     name: 'Portfolio',
// //     href: '/portfolio',
// //     children: [
// //       { name: 'Portfolio', href: '/portfolio' },
// //       { name: 'Portfolio 02', href: '/portfolio-2' },
// //       { name: 'Portfolio Details', href: '/portfolio-details' },
// //     ],
// //   },
// //   {
// //     name: 'News',
// //     href: '/blog',
// //     children: [
// //       { name: 'News Standard', href: '/blog' },
// //       { name: 'News Grid', href: '/blog-grid' },
// //       { name: 'News Left Sidebar', href: '/blog-left-sidebar' },
// //       { name: 'News Right Sidebar', href: '/blog-right-sidebar' },
// //       { name: 'News Details', href: '/blog-details' },
// //     ],
// //   },
// //   {
// //     name: 'Contact',
// //     href: '/contact',
// //   },
// // ];

// // // ==============================
// // // PAGES MEGA MENU
// // // ==============================

// // const pagesColumns = [
// //   {
// //     heading: 'Inner Pages',
// //     links: [
// //       { name: 'About Us', href: '/about' },
// //       { name: 'Portfolio', href: '/portfolio' },
// //       { name: 'Portfolio - 02', href: '/portfolio-2' },
// //       { name: 'Portfolio Details', href: '/portfolio-details' },
// //       { name: 'FAQ', href: '/faq' },
// //     ],
// //   },
// //   {
// //     heading: 'Inner Pages',
// //     links: [
// //       { name: 'Google Map Locations', href: '/locations' },
// //       { name: '404', href: '/404' },
// //       { name: 'Contact', href: '/contact' },
// //       { name: 'Coming Soon', href: '/coming-soon' },
// //     ],
// //   },
// //   {
// //     heading: 'Shop Pages',
// //     links: [
// //       { name: 'Shop', href: '/shop' },
// //       { name: 'Shop Grid', href: '/shop-grid' },
// //       { name: 'Shop Left sidebar', href: '/shop-left-sidebar' },
// //       { name: 'Shop right sidebar', href: '/shop-right-sidebar' },
// //       { name: 'Shop details', href: '/shop-details' },
// //     ],
// //   },
// //   {
// //     heading: 'Blog Pages',
// //     links: [
// //       { name: 'News', href: '/blog' },
// //       { name: 'News Grid', href: '/blog-grid' },
// //       { name: 'News Left sidebar', href: '/blog-left-sidebar' },
// //       { name: 'News Right sidebar', href: '/blog-right-sidebar' },
// //       { name: 'News details', href: '/blog-details' },
// //     ],
// //   },
// // ];

// // // ==============================
// // // HEADER COMPONENT
// // // ==============================

// // export default function Header() {
// //   const [mobileOpen, setMobileOpen] = useState(false);


// //   // Close mobile menu
// //   const closePanels = () => {
// //     setMobileOpen(false);
// //   };

// //   return (
// //     <>
// //       <header className="ltn__header-area ltn__header-3 section-bg-6 fiama-custom-header">

// //         {/* ================= TOP HEADER ================= */}

// //         <div className="ltn__header-middle-area fiama-header-top">
// //           <div className="container">
// //             <div className="row align-items-center">

// //               {/* LOGO */}

// //               <div className="col">
// //                 <div className="site-logo">
// //                   <Link to="/" onClick={closePanels}>
// //                     <img
// //                       src="/assets/img/logo.png"
// //                       alt="Fiama Flower Shop"
// //                     />
// //                   </Link>
// //                 </div>
// //               </div>

// //               {/* HEADER ACTIONS */}

// //               <div className="col">
// //                 <div className="ltn__header-options fiama-header-actions">

// //                   {/* CART ICON - STATIC */}

// //                   <button
// //                     type="button"
// //                     className="header-cart-button"
// //                     aria-label="Shopping Cart"
// //                     title="Shopping Cart"
// //                   >
// //                     <FiShoppingBag aria-hidden="true" />
// //                     <span>Cart</span>
// //                   </button>

// //                   {/* WISHLIST ICON - STATIC */}

// //                   <button
// //                     type="button"
// //                     className="header-wishlist-button"
// //                     aria-label="Wishlist"
// //                     title="Wishlist"
// //                   >
// //                     <FiHeart aria-hidden="true" />
// //                   </button>

// //                   {/* MOBILE MENU BUTTON */}

// //                   <Navbar.Toggle
// //                     aria-controls="mobile-navigation"
// //                     className="d-lg-none"
// //                     onClick={() => setMobileOpen(true)}
// //                     aria-label="Open menu"
// //                   >
// //                     <FiMenu aria-hidden="true" />
// //                   </Navbar.Toggle>

// //                 </div>
// //               </div>

// //             </div>
// //           </div>
// //         </div>

// //         {/* ================= DESKTOP NAVIGATION ================= */}

// //         <div className="ltn__header-bottom-area d-none d-lg-block">
// //           <div className="container">
// //             <Navbar expand="lg" className="ltn__main-menu p-0">
// //               <Navbar.Collapse>
// //                 <Nav className="mx-auto align-items-lg-center">

// //                   {menuItems.map((item) => {

// //                     // PAGES MEGA MENU

// //                     if (item.megaMenu) {
// //                       return (
// //                         <NavDropdown
// //                           key={item.name}
// //                           title={
// //                             <span className="d-inline-flex align-items-center gap-1">
// //                               {item.name}
// //                               <FiChevronDown />
// //                             </span>
// //                           }
// //                           id="desktop-pages-mega-menu"
// //                           className="menu-item-has-children fiama-mega-dropdown"
// //                         >
// //                           <div className="fiama-pages-mega-grid">

// //                             {pagesColumns.map((column, index) => (
// //                               <div
// //                                 className="fiama-pages-mega-column"
// //                                 key={`${column.heading}-${index}`}
// //                               >
// //                                 <div className="fiama-pages-mega-heading">
// //                                   {column.heading}
// //                                 </div>

// //                                 {column.links.map((link) => (
// //                                   <Link
// //                                     key={link.href}
// //                                     to={link.href}
// //                                     className="fiama-pages-mega-link"
// //                                   >
// //                                     {link.name}
// //                                   </Link>
// //                                 ))}

// //                               </div>
// //                             ))}

// //                           </div>
// //                         </NavDropdown>
// //                       );
// //                     }

// //                     // NORMAL DROPDOWN MENUS

// //                     if (item.children) {
// //                       return (
// //                         <NavDropdown
// //                           key={item.name}
// //                           title={
// //                             <span className="d-inline-flex align-items-center gap-1">
// //                               {item.name}
// //                               <FiChevronDown />
// //                             </span>
// //                           }
// //                           id={`desktop-${item.name.toLowerCase()}-dropdown`}
// //                           className="menu-item-has-children"
// //                         >

// //                           {item.children.map((child, index) => {

// //                             // NESTED DROPDOWN

// //                             if (child.children) {
// //                               return (
// //                                 <div
// //                                   key={child.name}
// //                                   className="fiama-nested-dropdown"
// //                                 >
// //                                   <div
// //                                     className="fiama-nested-dropdown-trigger"
// //                                     tabIndex={0}
// //                                   >
// //                                     <span>{child.name}</span>
// //                                     <FiChevronRight />
// //                                   </div>

// //                                   <div className="fiama-nested-dropdown-menu">
// //                                     {child.children.map((nested) => (
// //                                       <NavDropdown.Item
// //                                         key={nested.href}
// //                                         as={Link}
// //                                         to={nested.href}
// //                                       >
// //                                         {nested.name}
// //                                       </NavDropdown.Item>
// //                                     ))}
// //                                   </div>
// //                                 </div>
// //                               );
// //                             }

// //                             return (
// //                               <NavDropdown.Item
// //                                 key={child.href || index}
// //                                 as={Link}
// //                                 to={child.href}
// //                               >
// //                                 {child.name}
// //                               </NavDropdown.Item>
// //                             );
// //                           })}

// //                         </NavDropdown>
// //                       );
// //                     }

// //                     // NORMAL NAVIGATION LINK

// //                     return (
// //                       <Nav.Link
// //                         key={item.name}
// //                         as={Link}
// //                         to={item.href}
// //                       >
// //                         {item.name}
// //                       </Nav.Link>
// //                     );
// //                   })}

// //                 </Nav>
// //               </Navbar.Collapse>
// //             </Navbar>
// //           </div>
// //         </div>
// //       </header>

// //       {/* ================= MOBILE MENU ================= */}

// //       <Offcanvas
// //         show={mobileOpen}
// //         onHide={() => setMobileOpen(false)}
// //         placement="start"
// //         className="ltn__utilize ltn__utilize-mobile-menu"
// //       >
// //         <Offcanvas.Header>
// //           <Offcanvas.Title>Menu</Offcanvas.Title>

// //           <Button
// //             variant="link"
// //             className="p-0 border-0"
// //             onClick={() => setMobileOpen(false)}
// //             aria-label="Close menu"
// //           >
// //             <FiX />
// //           </Button>
// //         </Offcanvas.Header>

// //         <Offcanvas.Body>
// //           <Accordion flush>

// //             {menuItems.map((item, index) => {

// //               const children = item.megaMenu
// //                 ? pagesColumns.flatMap((column) => column.links)
// //                 : item.children;

// //               return (
// //                 <Accordion.Item
// //                   eventKey={String(index)}
// //                   key={item.name}
// //                 >

// //                   {children ? (
// //                     <>
// //                       <Accordion.Header>
// //                         <span className="d-inline-flex align-items-center gap-2">
// //                           {item.name}
// //                           <FiChevronDown />
// //                         </span>
// //                       </Accordion.Header>

// //                       <Accordion.Body>
// //                         <ul className="list-unstyled mb-0">

// //                           {children.map((child, childIndex) => (
// //                             <li
// //                               key={`${child.name}-${childIndex}`}
// //                               className="py-2"
// //                             >

// //                               {child.children ? (
// //                                 <div className="fiama-mobile-other-pages">

// //                                   <strong className="d-block mb-2">
// //                                     {child.name}
// //                                   </strong>

// //                                   <ul className="list-unstyled ps-3 mb-0">
// //                                     {child.children.map((nested) => (
// //                                       <li
// //                                         key={nested.href}
// //                                         className="py-2"
// //                                       >
// //                                         <Link
// //                                           to={nested.href}
// //                                           onClick={closePanels}
// //                                         >
// //                                           {nested.name}
// //                                         </Link>
// //                                       </li>
// //                                     ))}
// //                                   </ul>

// //                                 </div>
// //                               ) : (
// //                                 <Link
// //                                   to={child.href}
// //                                   onClick={closePanels}
// //                                 >
// //                                   {child.name}
// //                                 </Link>
// //                               )}

// //                             </li>
// //                           ))}

// //                         </ul>
// //                       </Accordion.Body>
// //                     </>
// //                   ) : (
// //                     <Accordion.Header>
// //                       <Link
// //                         to={item.href}
// //                         onClick={closePanels}
// //                         className="d-inline-flex align-items-center gap-2"
// //                       >
// //                         {item.name}
// //                         <FiChevronRight />
// //                       </Link>
// //                     </Accordion.Header>
// //                   )}

// //                 </Accordion.Item>
// //               );
// //             })}

// //           </Accordion>
// //         </Offcanvas.Body>
// //       </Offcanvas>

// //     </>
// //   );
// // }

















// import { useState } from 'react';
// import { Link } from 'react-router-dom';

// import {
//   Navbar,
//   Nav,
//   NavDropdown,
//   Offcanvas,
//   Accordion,
//   Button,
// } from 'react-bootstrap';

// import {
//   FiShoppingBag,
//   FiMenu,
//   FiChevronDown,
//   FiChevronRight,
//   FiX,
//   FiHeart,
// } from 'react-icons/fi';

// // ==============================
// // HEADER MENU ITEMS
// // ==============================

// const menuItems = [
//   {
//     name: 'Home',
//     href: '/',
//     children: [
//       { name: 'Home Style 1', href: '/' },
//       { name: 'Home Style 2', href: '/index-2' },
//       { name: 'Home Style 3', href: '/index-3' },
//       { name: 'Home Style 4', href: '/index-4' },
//     ],
//   },
//   {
//     name: 'Pages',
//     href: '/about',
//     megaMenu: true,
//   },
//   {
//     name: 'Shop',
//     href: '/shop',
//     children: [
//       { name: 'Shop Standard', href: '/shop' },
//       { name: 'Shop Grid', href: '/shop-grid' },
//       { name: 'Shop Left Sidebar', href: '/shop-left-sidebar' },
//       { name: 'Shop Right Sidebar', href: '/shop-right-sidebar' },
//       { name: 'Shop Details', href: '/shop-details' },
//       {
//         name: 'Other Pages',
//         children: [
//           { name: 'Cart', href: '/cart' },
//           { name: 'Wishlist', href: '/wishlist' },
//           { name: 'Order Tracking', href: '/order-tracking' },
//           { name: 'Sign In', href: '/login' },
//           { name: 'Register', href: '/register' },
//         ],
//       },
//     ],
//   },
//   {
//     name: 'Portfolio',
//     href: '/portfolio',
//     children: [
//       { name: 'Portfolio', href: '/portfolio' },
//       { name: 'Portfolio 02', href: '/portfolio-2' },
//       { name: 'Portfolio Details', href: '/portfolio-details' },
//     ],
//   },
//   {
//     name: 'News',
//     href: '/blog',
//     children: [
//       { name: 'News Standard', href: '/blog' },
//       { name: 'News Grid', href: '/blog-grid' },
//       { name: 'News Left Sidebar', href: '/blog-left-sidebar' },
//       { name: 'News Right Sidebar', href: '/blog-right-sidebar' },
//       { name: 'News Details', href: '/blog-details' },
//     ],
//   },
//   {
//     name: 'Contact',
//     href: '/contact',
//   },
// ];

// // ==============================
// // PAGES MEGA MENU
// // ==============================

// const pagesColumns = [
//   {
//     heading: 'Inner Pages',
//     links: [
//       { name: 'About Us', href: '/about' },
//       { name: 'Portfolio', href: '/portfolio' },
//       { name: 'Portfolio - 02', href: '/portfolio-2' },
//       { name: 'Portfolio Details', href: '/portfolio-details' },
//       { name: 'FAQ', href: '/faq' },
//     ],
//   },
//   {
//     heading: 'Inner Pages',
//     links: [
//       { name: 'Google Map Locations', href: '/locations' },
//       { name: '404', href: '/404' },
//       { name: 'Contact', href: '/contact' },
//       { name: 'Coming Soon', href: '/coming-soon' },
//     ],
//   },
//   {
//     heading: 'Shop Pages',
//     links: [
//       { name: 'Shop', href: '/shop' },
//       { name: 'Shop Grid', href: '/shop-grid' },
//       { name: 'Shop Left sidebar', href: '/shop-left-sidebar' },
//       { name: 'Shop right sidebar', href: '/shop-right-sidebar' },
//       { name: 'Shop details', href: '/shop-details' },
//     ],
//   },
//   {
//     heading: 'Blog Pages',
//     links: [
//       { name: 'News', href: '/blog' },
//       { name: 'News Grid', href: '/blog-grid' },
//       { name: 'News Left sidebar', href: '/blog-left-sidebar' },
//       { name: 'News Right sidebar', href: '/blog-right-sidebar' },
//       { name: 'News details', href: '/blog-details' },
//     ],
//   },
// ];

// // ==============================
// // HEADER COMPONENT
// // ==============================

// export default function Header() {
//   const [mobileOpen, setMobileOpen] = useState(false);


//   const closePanels = () => {
//     setMobileOpen(false);
//   };

//   return (
//     <>
//       <header className="ltn__header-area ltn__header-3 section-bg-6 fiama-custom-header">

//         {/* ================= TOP HEADER ================= */}

//         <div className="ltn__header-middle-area fiama-header-top">
//           <div className="container">
//             <div className="row align-items-center">

//               {/* LOGO */}

//               <div className="col">
//                 <div className="site-logo">
//                   <Link to="/" onClick={closePanels}>
//                     <img
//                       src="/assets/img/logo.png"
//                       alt="Fiama Flower Shop"
//                     />
//                   </Link>
//                 </div>
//               </div>

//               {/* HEADER ACTIONS */}

//               <div className="col">
//                 <div className="ltn__header-options fiama-header-actions">

//                   {/* CART ICON - STATIC PAGE */}

//                   <Link
//                     to="/cart"
//                     className="header-cart-button"
//                     aria-label="Shopping Cart"
//                     title="Shopping Cart"
//                   >
//                     <FiShoppingBag aria-hidden="true" />
//                     <span>Cart</span>
//                   </Link>

//                   {/* WISHLIST ICON - STATIC PAGE */}

//                   <Link
//                     to="/wishlist"
//                     className="header-wishlist-button"
//                     aria-label="Wishlist"
//                     title="Wishlist"
//                   >
//                     <FiHeart aria-hidden="true" />
//                   </Link>

//                   {/* MOBILE MENU BUTTON */}

//                   <Navbar.Toggle
//                     aria-controls="mobile-navigation"
//                     className="d-lg-none"
//                     onClick={() => setMobileOpen(true)}
//                     aria-label="Open menu"
//                   >
//                     <FiMenu aria-hidden="true" />
//                   </Navbar.Toggle>

//                 </div>
//               </div>

//             </div>
//           </div>
//         </div>

//         {/* ================= DESKTOP NAVIGATION ================= */}

//         <div className="ltn__header-bottom-area d-none d-lg-block">
//           <div className="container">
//             <Navbar expand="lg" className="ltn__main-menu p-0">
//               <Navbar.Collapse>
//                 <Nav className="mx-auto align-items-lg-center">

//                   {menuItems.map((item) => {

//                     // PAGES MEGA MENU

//                     if (item.megaMenu) {
//                       return (
//                         <NavDropdown
//                           key={item.name}
//                           title={
//                             <span className="d-inline-flex align-items-center gap-1">
//                               {item.name}
//                               <FiChevronDown />
//                             </span>
//                           }
//                           id="desktop-pages-mega-menu"
//                           className="menu-item-has-children fiama-mega-dropdown"
//                         >
//                           <div className="fiama-pages-mega-grid">

//                             {pagesColumns.map((column, index) => (
//                               <div
//                                 className="fiama-pages-mega-column"
//                                 key={`${column.heading}-${index}`}
//                               >
//                                 <div className="fiama-pages-mega-heading">
//                                   {column.heading}
//                                 </div>

//                                 {column.links.map((link) => (
//                                   <Link
//                                     key={link.href}
//                                     to={link.href}
//                                     className="fiama-pages-mega-link"
//                                   >
//                                     {link.name}
//                                   </Link>
//                                 ))}

//                               </div>
//                             ))}

//                           </div>
//                         </NavDropdown>
//                       );
//                     }

//                     // NORMAL DROPDOWN MENUS

//                     if (item.children) {
//                       return (
//                         <NavDropdown
//                           key={item.name}
//                           title={
//                             <span className="d-inline-flex align-items-center gap-1">
//                               {item.name}
//                               <FiChevronDown />
//                             </span>
//                           }
//                           id={`desktop-${item.name.toLowerCase()}-dropdown`}
//                           className="menu-item-has-children"
//                         >

//                           {item.children.map((child, index) => {

//                             // NESTED DROPDOWN

//                             if (child.children) {
//                               return (
//                                 <div
//                                   key={child.name}
//                                   className="fiama-nested-dropdown"
//                                 >
//                                   <div
//                                     className="fiama-nested-dropdown-trigger"
//                                     tabIndex={0}
//                                   >
//                                     <span>{child.name}</span>
//                                     <FiChevronRight />
//                                   </div>

//                                   <div className="fiama-nested-dropdown-menu">
//                                     {child.children.map((nested) => (
//                                       <NavDropdown.Item
//                                         key={nested.href}
//                                         as={Link}
//                                         to={nested.href}
//                                       >
//                                         {nested.name}
//                                       </NavDropdown.Item>
//                                     ))}
//                                   </div>
//                                 </div>
//                               );
//                             }

//                             return (
//                               <NavDropdown.Item
//                                 key={child.href || index}
//                                 as={Link}
//                                 to={child.href}
//                               >
//                                 {child.name}
//                               </NavDropdown.Item>
//                             );
//                           })}

//                         </NavDropdown>
//                       );
//                     }

//                     // NORMAL NAVIGATION LINK

//                     return (
//                       <Nav.Link
//                         key={item.name}
//                         as={Link}
//                         to={item.href}
//                       >
//                         {item.name}
//                       </Nav.Link>
//                     );
//                   })}

//                 </Nav>
//               </Navbar.Collapse>
//             </Navbar>
//           </div>
//         </div>
//       </header>

//       {/* ================= MOBILE MENU ================= */}

//       <Offcanvas
//         show={mobileOpen}
//         onHide={() => setMobileOpen(false)}
//         placement="start"
//         className="ltn__utilize ltn__utilize-mobile-menu"
//       >
//         <Offcanvas.Header>
//           <Offcanvas.Title>Menu</Offcanvas.Title>

//           <Button
//             variant="link"
//             className="p-0 border-0"
//             onClick={() => setMobileOpen(false)}
//             aria-label="Close menu"
//           >
//             <FiX />
//           </Button>
//         </Offcanvas.Header>

//         <Offcanvas.Body>
//           <Accordion flush>

//             {menuItems.map((item, index) => {

//               const children = item.megaMenu
//                 ? pagesColumns.flatMap((column) => column.links)
//                 : item.children;

//               return (
//                 <Accordion.Item
//                   eventKey={String(index)}
//                   key={item.name}
//                 >

//                   {children ? (
//                     <>
//                       <Accordion.Header>
//                         <span className="d-inline-flex align-items-center gap-2">
//                           {item.name}
//                           <FiChevronDown />
//                         </span>
//                       </Accordion.Header>

//                       <Accordion.Body>
//                         <ul className="list-unstyled mb-0">

//                           {children.map((child, childIndex) => (
//                             <li
//                               key={`${child.name}-${childIndex}`}
//                               className="py-2"
//                             >

//                               {child.children ? (
//                                 <div className="fiama-mobile-other-pages">

//                                   <strong className="d-block mb-2">
//                                     {child.name}
//                                   </strong>

//                                   <ul className="list-unstyled ps-3 mb-0">
//                                     {child.children.map((nested) => (
//                                       <li
//                                         key={nested.href}
//                                         className="py-2"
//                                       >
//                                         <Link
//                                           to={nested.href}
//                                           onClick={closePanels}
//                                         >
//                                           {nested.name}
//                                         </Link>
//                                       </li>
//                                     ))}
//                                   </ul>

//                                 </div>
//                               ) : (
//                                 <Link
//                                   to={child.href}
//                                   onClick={closePanels}
//                                 >
//                                   {child.name}
//                                 </Link>
//                               )}

//                             </li>
//                           ))}

//                         </ul>
//                       </Accordion.Body>
//                     </>
//                   ) : (
//                     <Accordion.Header>
//                       <Link
//                         to={item.href}
//                         onClick={closePanels}
//                         className="d-inline-flex align-items-center gap-2"
//                       >
//                         {item.name}
//                         <FiChevronRight />
//                       </Link>
//                     </Accordion.Header>
//                   )}

//                 </Accordion.Item>
//               );
//             })}

//           </Accordion>
//         </Offcanvas.Body>
//       </Offcanvas>
//     </>
//   );
// }







import { useState } from 'react';
import { Link } from 'react-router-dom';

import {
  Navbar,
  Nav,
  NavDropdown,
  Offcanvas,
  Accordion,
  Button,
} from 'react-bootstrap';

import {
  FiShoppingBag,
  FiMenu,
  FiChevronDown,
  FiChevronRight,
  FiX,
  FiHeart,
} from 'react-icons/fi';

// ==============================
// HEADER MENU ITEMS
// ==============================

const menuItems = [
  {
    name: 'Home',
    href: '/',
    children: [
      { name: 'Home Style 1', href: '/' },
      { name: 'Home Style 2', href: '/index-2' },
      { name: 'Home Style 3', href: '/index-3' },
      { name: 'Home Style 4', href: '/index-4' },
    ],
  },
  {
    name: 'Pages',
    href: '/about',
    megaMenu: true,
  },
  {
    name: 'Shop',
    href: '/shop',
    children: [
      { name: 'Shop Standard', href: '/shop' },
      { name: 'Shop Grid', href: '/shop-grid' },
      { name: 'Shop Left Sidebar', href: '/shop-left-sidebar' },
      { name: 'Shop Right Sidebar', href: '/shop-right-sidebar' },
      { name: 'Shop Details', href: '/shop-details' },
      {
        name: 'Other Pages',
        children: [
          { name: 'My Account', href: '/account' },
          { name: 'Cart', href: '/cart' },
          { name: 'Wishlist', href: '/wishlist' },
          { name: 'Checkout', href: '/checkout' },
          { name: 'Sign In', href: '/login' },
          { name: 'Register', href: '/register' },
        ],
      },
    ],
  },
  {
    name: 'Portfolio',
    href: '/portfolio',
    children: [
      { name: 'Portfolio', href: '/portfolio' },
      { name: 'Portfolio 02', href: '/portfolio-2' },
      { name: 'Portfolio Details', href: '/portfolio-details' },
    ],
  },
  {
    name: 'News',
    href: '/blog',
    children: [
      { name: 'News Standard', href: '/blog' },
      { name: 'News Grid', href: '/blog-grid' },
      { name: 'News Left Sidebar', href: '/blog-left-sidebar' },
      { name: 'News Right Sidebar', href: '/blog-right-sidebar' },
      { name: 'News Details', href: '/blog-details' },
    ],
  },
  {
    name: 'Contact',
    href: '/contact',
  },
];

// ==============================
// PAGES MEGA MENU
// ==============================

const pagesColumns = [
  {
    heading: 'Inner Pages',
    links: [
      { name: 'About Us', href: '/about' },
      { name: 'Portfolio', href: '/portfolio' },
      { name: 'Portfolio - 02', href: '/portfolio-2' },
      { name: 'Portfolio Details', href: '/portfolio-details' },
      { name: 'FAQ', href: '/faq' },
    ],
  },
  {
    heading: 'Inner Pages',
    links: [
      { name: 'Google Map Locations', href: '/locations' },
      { name: '404', href: '/404' },
      { name: 'Contact', href: '/contact' },
      { name: 'Coming Soon', href: '/coming-soon' },
    ],
  },
  {
    heading: 'Shop Pages',
    links: [
      { name: 'Shop', href: '/shop' },
      { name: 'Shop Grid', href: '/shop-grid' },
      { name: 'Shop Left sidebar', href: '/shop-left-sidebar' },
      { name: 'Shop Right sidebar', href: '/shop-right-sidebar' },
      { name: 'Shop Details', href: '/shop-details' },
    ],
  },
  {
    heading: 'Blog Pages',
    links: [
      { name: 'News', href: '/blog' },
      { name: 'News Grid', href: '/blog-grid' },
      { name: 'News Left sidebar', href: '/blog-left-sidebar' },
      { name: 'News Right sidebar', href: '/blog-right-sidebar' },
      { name: 'News Details', href: '/blog-details' },
    ],
  },
];

// ==============================
// HEADER COMPONENT
// ==============================

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const { cartItems, cartCount, cartTotal, updateQuantity, removeFromCart } = useCart();


  const closePanels = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header className="ltn__header-area ltn__header-3 section-bg-6 fiama-custom-header">

        {/* ================= TOP HEADER ================= */}

        <div className="ltn__header-middle-area fiama-header-top">
          <div className="container">
            <div className="row align-items-center">

              {/* LOGO */}

              <div className="col">
                <div className="site-logo">
                  <Link to="/" onClick={closePanels}>
                    <img
                      src="/assets/img/logo.png"
                      alt="Fiama Flower Shop"
                    />
                  </Link>
                </div>
              </div>

              {/* HEADER ACTIONS */}

              <div className="col">
                <div className="ltn__header-options fiama-header-actions">

                  {/* CART */}

                  <button
                    type="button"
                    className="header-cart-button"
                    aria-label="Shopping Cart"
                    title="Shopping Cart"
                    onClick={() => setCartOpen(true)}
                  >
                    <FiShoppingBag aria-hidden="true" />
                    <span>Cart</span>
                    {cartCount > 0 && <span className="fiama-header-cart-count">{cartCount}</span>}
                  </button>

                  {/* WISHLIST */}

                  <Link
                    to="/wishlist"
                    className="header-wishlist-button"
                    aria-label="Wishlist"
                    title="Wishlist"
                  >
                    <FiHeart aria-hidden="true" />
                  </Link>

                  {/* MOBILE MENU BUTTON */}

                  <Navbar.Toggle
                    aria-controls="mobile-navigation"
                    className="d-lg-none"
                    onClick={() => setMobileOpen(true)}
                    aria-label="Open menu"
                  >
                    <FiMenu aria-hidden="true" />
                  </Navbar.Toggle>

                </div>
              </div>

            </div>
          </div>
        </div>

        {/* ================= DESKTOP NAVIGATION ================= */}

        <div className="ltn__header-bottom-area d-none d-lg-block">
          <div className="container">
            <Navbar expand="lg" className="ltn__main-menu p-0">
              <Navbar.Collapse>
                <Nav className="mx-auto align-items-lg-center">

                  {menuItems.map((item) => {

                    // PAGES MEGA MENU

                    if (item.megaMenu) {
                      return (
                        <NavDropdown
                          key={item.name}
                          title={
                            <span className="d-inline-flex align-items-center gap-1">
                              {item.name}
                              <FiChevronDown />
                            </span>
                          }
                          id="desktop-pages-mega-menu"
                          className="menu-item-has-children fiama-mega-dropdown"
                        >
                          <div className="fiama-pages-mega-grid">

                            {pagesColumns.map((column, index) => (
                              <div
                                className="fiama-pages-mega-column"
                                key={`${column.heading}-${index}`}
                              >
                                <div className="fiama-pages-mega-heading">
                                  {column.heading}
                                </div>

                                {column.links.map((link) => (
                                  <Link
                                    key={link.href}
                                    to={link.href}
                                    className="fiama-pages-mega-link"
                                  >
                                    {link.name}
                                  </Link>
                                ))}

                              </div>
                            ))}

                          </div>
                        </NavDropdown>
                      );
                    }

                    // NORMAL DROPDOWN MENUS

                    if (item.children) {
                      return (
                        <NavDropdown
                          key={item.name}
                          title={
                            <span className="d-inline-flex align-items-center gap-1">
                              {item.name}
                              <FiChevronDown />
                            </span>
                          }
                          id={`desktop-${item.name.toLowerCase()}-dropdown`}
                          className="menu-item-has-children"
                        >

                          {item.children.map((child, index) => {

                            // NESTED DROPDOWN

                            if (child.children) {
                              return (
                                <div
                                  key={child.name}
                                  className="fiama-nested-dropdown"
                                >
                                  <div
                                    className="fiama-nested-dropdown-trigger"
                                    tabIndex={0}
                                  >
                                    <span>{child.name}</span>
                                    <FiChevronRight />
                                  </div>

                                  <div className="fiama-nested-dropdown-menu">
                                    {child.children.map((nested) => (
                                      <NavDropdown.Item
                                        key={nested.href}
                                        as={Link}
                                        to={nested.href}
                                      >
                                        {nested.name}
                                      </NavDropdown.Item>
                                    ))}
                                  </div>
                                </div>
                              );
                            }

                            return (
                              <NavDropdown.Item
                                key={child.href || index}
                                as={Link}
                                to={child.href}
                              >
                                {child.name}
                              </NavDropdown.Item>
                            );
                          })}

                        </NavDropdown>
                      );
                    }

                    // NORMAL NAVIGATION LINK

                    return (
                      <Nav.Link
                        key={item.name}
                        as={Link}
                        to={item.href}
                      >
                        {item.name}
                      </Nav.Link>
                    );
                  })}

                </Nav>
              </Navbar.Collapse>
            </Navbar>
          </div>
        </div>
      </header>

      {/* ================= MOBILE MENU ================= */}

      <Offcanvas
        show={mobileOpen}
        onHide={() => setMobileOpen(false)}
        placement="start"
        className="ltn__utilize ltn__utilize-mobile-menu"
      >
        <Offcanvas.Header>
          <Offcanvas.Title>Menu</Offcanvas.Title>

          <Button
            variant="link"
            className="p-0 border-0"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <FiX />
          </Button>
        </Offcanvas.Header>

        <Offcanvas.Body>
          <Accordion flush>

            {menuItems.map((item, index) => {

              const children = item.megaMenu
                ? pagesColumns.flatMap((column) => column.links)
                : item.children;

              return (
                <Accordion.Item
                  eventKey={String(index)}
                  key={item.name}
                >

                  {children ? (
                    <>
                      <Accordion.Header>
                        <span className="d-inline-flex align-items-center gap-2">
                          {item.name}
                          <FiChevronDown />
                        </span>
                      </Accordion.Header>

                      <Accordion.Body>
                        <ul className="list-unstyled mb-0">

                          {children.map((child, childIndex) => (
                            <li
                              key={`${child.name}-${childIndex}`}
                              className="py-2"
                            >

                              {child.children ? (
                                <div className="fiama-mobile-other-pages">

                                  <strong className="d-block mb-2">
                                    {child.name}
                                  </strong>

                                  <ul className="list-unstyled ps-3 mb-0">
                                    {child.children.map((nested) => (
                                      <li
                                        key={nested.href}
                                        className="py-2"
                                      >
                                        <Link
                                          to={nested.href}
                                          onClick={closePanels}
                                        >
                                          {nested.name}
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>

                                </div>
                              ) : (
                                <Link
                                  to={child.href}
                                  onClick={closePanels}
                                >
                                  {child.name}
                                </Link>
                              )}

                            </li>
                          ))}

                        </ul>
                      </Accordion.Body>
                    </>
                  ) : (
                    <Accordion.Header>
                      <Link
                        to={item.href}
                        onClick={closePanels}
                        className="d-inline-flex align-items-center gap-2"
                      >
                        {item.name}
                        <FiChevronRight />
                      </Link>
                    </Accordion.Header>
                  )}

                </Accordion.Item>
              );
            })}

          </Accordion>
        </Offcanvas.Body>
      </Offcanvas>

      <Offcanvas
        show={cartOpen}
        onHide={() => setCartOpen(false)}
        placement="end"
        className="fiama-header-cart-drawer"
      >
        <Offcanvas.Header>
          <Offcanvas.Title>YOUR CART ({cartCount})</Offcanvas.Title>
          <Button variant="link" className="p-0 border-0 text-dark" onClick={() => setCartOpen(false)} aria-label="Close cart">
            <FiX size={22} />
          </Button>
        </Offcanvas.Header>
        <Offcanvas.Body>
          {cartItems.length === 0 ? (
            <div className="text-center py-5">
              <FiShoppingBag size={42} />
              <h5 className="mt-3">Your cart is empty</h5>
              <p>There are no products in your cart.</p>
              <Link to="/shop" className="btn fiama-drawer-view-cart" onClick={() => setCartOpen(false)}>
                CONTINUE SHOPPING
              </Link>
            </div>
          ) : (
            <>
              <div className="fiama-drawer-products">
                {cartItems.map((item) => {
                  const price = Number(String(item.price).replace(/[^0-9.]/g, '')) || 0;
                  return (
                    <div className="fiama-drawer-product" key={item.id}>
                      <img
  src={item.image || getProductImage(item.id)}
  alt={item.name || 'Product'}
  onError={(event) => {
    event.currentTarget.onerror = null;
    event.currentTarget.src = getProductImage(item.id);
  }}
/>
                      <div className="fiama-drawer-product-info">
                        <h6>{item.name}</h6>
                        <p>${price.toFixed(2)}</p>
                        <div className="fiama-drawer-quantity">
                          <button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                          <span>{item.quantity}</span>
                          <button type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                          <button type="button" className="fiama-drawer-remove" onClick={() => removeFromCart(item.id)}>Remove</button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="fiama-drawer-subtotal">
                <strong>Subtotal:</strong>
                <strong>${cartTotal.toFixed(2)}</strong>
              </div>
              <Link to="/cart" className="btn fiama-drawer-view-cart" onClick={() => setCartOpen(false)}>
                VIEW CART
              </Link>
              <Link to="/checkout" className="btn fiama-drawer-checkout" onClick={() => setCartOpen(false)}>
                CHECKOUT
              </Link>
            </>
          )}
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
}





