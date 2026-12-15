


// import { Link } from 'react-router-dom';
// import {
//   Accordion,
//   Button,
//   Form,
//   Table,
// } from 'react-bootstrap';

// import { getProductImage } from '../../data/fiamaImages';
// import BrandLogoSection from '../../components/Common/BrandLogoSection.jsx';

// const countries = [
//   'Australia',
//   'Canada',
//   'China',
//   'Morocco',
//   'Saudi Arabia',
//   'United Kingdom (UK)',
//   'United States (US)',
// ];

// const cartItems = [
//   {
//     id: 1,
//     name: 'Pink Flower Tree',
//     price: 18,
//     quantity: 2,
//     image: getProductImage(1),
//   },
//   {
//     id: 2,
//     name: 'Premium Joyful',
//     price: 25,
//     quantity: 1,
//     image: getProductImage(2),
//   },
//   {
//     id: 3,
//     name: 'The White Rose',
//     price: 32,
//     quantity: 1,
//     image: getProductImage(3),
//   },
// ];

// const subtotal = cartItems.reduce(
//   (total, item) => total + item.price * item.quantity,
//   0
// );

// const shipping = 15;
// const vat = 0;
// const orderTotal = subtotal + shipping + vat;

// export default function Checkout() {
//   return (
//     <main>
//       {/* BREADCRUMB */}
//       <section className="ltn__breadcrumb-area ltn__breadcrumb-area-4 ltn__breadcrumb-color-white---">
//         <div className="container">
//           <div className="row">
//             <div className="col-lg-12">
//               <div className="ltn__breadcrumb-inner text-center">
//                 <h1 className="ltn__page-title">Checkout</h1>

//                 <div className="ltn__breadcrumb-list">
//                   <ul>
//                     <li><Link to="/">Home</Link></li>
//                     <li>Checkout</li>
//                   </ul>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* CHECKOUT AREA */}
//       <section className="ltn__checkout-area mb-5 mb-lg-100">
//         <div className="container">
//           <div className="row">
//             <div className="col-lg-12">
//               <div className="ltn__checkout-inner">

//                 {/* RETURNING CUSTOMER */}
//                 <div className="ltn__checkout-single-content ltn__returning-customer-wrap mb-4">
//                   <h5>
//                     Returning customer?{' '}
//                     <span className="ltn__secondary-color">
//                       Click here to login
//                     </span>
//                   </h5>

//                   <div className="ltn__checkout-single-content-info">
//                     <div className="border p-4">
//                       <p>Please login your account.</p>

//                       <Form>
//                         <div className="row">
//                           <Form.Group className="col-md-6 mb-3">
//                             <Form.Control
//                               placeholder="Enter your name"
//                               disabled
//                             />
//                           </Form.Group>

//                           <Form.Group className="col-md-6 mb-3">
//                             <Form.Control
//                               type="email"
//                               placeholder="Enter email address"
//                               disabled
//                             />
//                           </Form.Group>
//                         </div>

//                         <Button
//                           type="button"
//                           className="theme-btn-1"
//                           disabled
//                         >
//                           Login
//                         </Button>

//                         <Form.Check
//                           inline
//                           label="Remember me"
//                           className="ms-3"
//                           disabled
//                         />

//                         <p className="mt-3 mb-0">
//                           <Link to="/register">
//                             Lost your password?
//                           </Link>
//                         </p>
//                       </Form>
//                     </div>
//                   </div>
//                 </div>

//                 {/* COUPON CODE */}
//                 <div className="ltn__checkout-single-content ltn__coupon-code-wrap mb-4">
//                   <h5>
//                     Have a coupon?{' '}
//                     <span className="ltn__secondary-color">
//                       Click here to enter your code
//                     </span>
//                   </h5>

//                   <div className="ltn__checkout-single-content-info">
//                     <div className="border p-4">
//                       <p>
//                         If you have a coupon code, please apply it below.
//                       </p>

//                       <Form className="d-flex flex-wrap gap-2">
//                         <Form.Control
//                           placeholder="Coupon code"
//                           disabled
//                           className="fiama-checkout-coupon-input"
//                         />

//                         <Button
//                           type="button"
//                           className="theme-btn-2"
//                           disabled
//                         >
//                           Apply Coupon
//                         </Button>
//                       </Form>
//                     </div>
//                   </div>
//                 </div>

//                 {/* BILLING DETAILS */}
//                 <div className="ltn__checkout-single-content mt-5">
//                   <h4 className="title-2">Billing Details</h4>

//                   <div className="ltn__checkout-single-content-info">
//                     <Form>
//                       <h6>Personal Information</h6>

//                       <div className="row">
//                         <Form.Group className="col-md-6 mb-3">
//                           <Form.Control
//                             placeholder="First name"
//                             disabled
//                           />
//                         </Form.Group>

//                         <Form.Group className="col-md-6 mb-3">
//                           <Form.Control
//                             placeholder="Last name"
//                             disabled
//                           />
//                         </Form.Group>

//                         <Form.Group className="col-md-6 mb-3">
//                           <Form.Control
//                             type="email"
//                             placeholder="email address"
//                             disabled
//                           />
//                         </Form.Group>

//                         <Form.Group className="col-md-6 mb-3">
//                           <Form.Control
//                             placeholder="phone number"
//                             disabled
//                           />
//                         </Form.Group>

//                         <Form.Group className="col-md-6 mb-3">
//                           <Form.Control
//                             placeholder="Company name (optional)"
//                             disabled
//                           />
//                         </Form.Group>

//                         <Form.Group className="col-md-6 mb-3">
//                           <Form.Control
//                             placeholder="Company address (optional)"
//                             disabled
//                           />
//                         </Form.Group>
//                       </div>

//                       {/* COUNTRY */}
//                       <div className="row">
//                         <Form.Group className="col-lg-4 col-md-6 mb-3">
//                           <Form.Label>Country</Form.Label>

//                           <Form.Select disabled defaultValue="">
//                             <option value="">Select Country</option>

//                             {countries.map((country) => (
//                               <option key={country} value={country}>
//                                 {country}
//                               </option>
//                             ))}
//                           </Form.Select>
//                         </Form.Group>

//                         {/* ADDRESS */}
//                         <div className="col-lg-12 mb-3">
//                           <h6>Address</h6>

//                           <div className="row">
//                             <Form.Group className="col-md-6 mb-3">
//                               <Form.Control
//                                 placeholder="House number and street name"
//                                 disabled
//                               />
//                             </Form.Group>

//                             <Form.Group className="col-md-6 mb-3">
//                               <Form.Control
//                                 placeholder="Apartment, suite, unit etc. (optional)"
//                                 disabled
//                               />
//                             </Form.Group>
//                           </div>
//                         </div>

//                         {/* CITY */}
//                         <Form.Group className="col-lg-4 col-md-6 mb-3">
//                           <Form.Label>Town / City</Form.Label>
//                           <Form.Control placeholder="City" disabled />
//                         </Form.Group>

//                         {/* STATE */}
//                         <Form.Group className="col-lg-4 col-md-6 mb-3">
//                           <Form.Label>State</Form.Label>
//                           <Form.Control placeholder="State" disabled />
//                         </Form.Group>

//                         {/* ZIP */}
//                         <Form.Group className="col-lg-4 col-md-6 mb-3">
//                           <Form.Label>Zip</Form.Label>
//                           <Form.Control placeholder="Zip" disabled />
//                         </Form.Group>
//                       </div>

//                       {/* CREATE ACCOUNT */}
//                       <Form.Group className="mb-4">
//                         <Form.Check
//                           type="checkbox"
//                           label="Create an account?"
//                           disabled
//                         />
//                       </Form.Group>

//                       {/* ORDER NOTES */}
//                       <h6>Order Notes (optional)</h6>

//                       <Form.Group className="mb-4">
//                         <Form.Control
//                           as="textarea"
//                           rows={4}
//                           placeholder="Notes about your order, e.g. special notes for delivery."
//                           disabled
//                         />
//                       </Form.Group>

//                       <div className="row">
//                         {/* PAYMENT METHOD */}
//                         <div className="col-lg-6">
//                           <div className="ltn__checkout-payment-method mt-4">
//                             <h4 className="title-2">
//                               Payment Method
//                             </h4>

//                             <Accordion defaultActiveKey="cod">
//                               <Accordion.Item eventKey="check">
//                                 <Accordion.Header>
//                                   Check payments
//                                 </Accordion.Header>

//                                 <Accordion.Body>
//                                   Please send a check to Store Name,
//                                   Store Street, Store Town, Store State /
//                                   County, Store Postcode.
//                                 </Accordion.Body>
//                               </Accordion.Item>

//                               <Accordion.Item eventKey="cod">
//                                 <Accordion.Header>
//                                   Cash on delivery
//                                 </Accordion.Header>

//                                 <Accordion.Body>
//                                   Pay with cash upon delivery.
//                                 </Accordion.Body>
//                               </Accordion.Item>

//                               <Accordion.Item eventKey="paypal">
//                                 <Accordion.Header>
//                                   PayPal
//                                 </Accordion.Header>

//                                 <Accordion.Body>
//                                   Pay via PayPal; you can pay with your
//                                   credit card if you donâ€™t have a PayPal
//                                   account.
//                                 </Accordion.Body>
//                               </Accordion.Item>
//                             </Accordion>

//                             <div className="ltn__payment-note mt-4 mb-4">
//                               <p>
//                                 Your personal data will be used to process
//                                 your order, support your experience
//                                 throughout this website, and for other
//                                 purposes described in our privacy policy.
//                               </p>
//                             </div>

//                             <Button
//                               type="button"
//                               className="theme-btn-1 text-uppercase w-100"
//                               disabled
//                             >
//                               Place order
//                             </Button>
//                           </div>
//                         </div>

//                         {/* CART TOTALS */}
//                         <div className="col-lg-6">
//                           <div className="shoping-cart-total mt-4">
//                             <h4 className="title-2">Cart Totals</h4>

//                             <Table>
//                               <tbody>
//                                 {cartItems.map((item) => (
//                                   <tr key={item.id}>
//                                     <td>
//                                       {item.name}{' '}
//                                       <strong>
//                                         Ã— {item.quantity}
//                                       </strong>
//                                     </td>

//                                     <td>
//                                       ${(item.price * item.quantity).toFixed(2)}
//                                     </td>
//                                   </tr>
//                                 ))}

//                                 <tr>
//                                   <td>Shipping and Handling</td>
//                                   <td>${shipping.toFixed(2)}</td>
//                                 </tr>

//                                 <tr>
//                                   <td>Vat</td>
//                                   <td>${vat.toFixed(2)}</td>
//                                 </tr>

//                                 <tr>
//                                   <td><strong>Order Total</strong></td>
//                                   <td>
//                                     <strong>
//                                       ${orderTotal.toFixed(2)}
//                                     </strong>
//                                   </td>
//                                 </tr>
//                               </tbody>
//                             </Table>
//                           </div>
//                         </div>
//                       </div>
//                     </Form>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* BRAND LOGOS */}
//           <div className="mt-5">
//             <BrandLogoSection />
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }












import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Form,
  Button,
} from "react-bootstrap";
import { Link } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaBuilding,
  FaMapMarkerAlt,
} from "react-icons/fa";


function Checkout() {
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [showLogin, setShowLogin] = useState(false);
  const [showCoupon, setShowCoupon] = useState(false);
  const [createAccount, setCreateAccount] = useState(false);

  // Read cart data
  const cartItems = (() => {
    try {
      return JSON.parse(localStorage.getItem("fiama_cart")) || [];
    } catch {
      return [];
    }
  })();

  const getPrice = (price) => {
    return Number(String(price || 0).replace(/[^0-9.]/g, "")) || 0;
  };

  const subtotal = cartItems.reduce(
    (total, item) =>
      total +
      getPrice(item.price) * Number(item.quantity || 1),
    0
  );

  const shipping = cartItems.length > 0 ? 15 : 0;
  const vat = 0;
  const orderTotal = subtotal + shipping + vat;

  return (
    <main className="fiama-checkout">

      {/* PAGE TITLE */}

      <section className="checkout-page-title">
        <Container>
          <h1>Checkout</h1>

          <div className="checkout-breadcrumb">
            <Link to="/">Home</Link>
            <span>â€º</span>
            <span>Checkout</span>
          </div>
        </Container>
      </section>

      <Container className="checkout-container">

        {/* LOGIN NOTICE */}

        <div className="checkout-notice">
          Returning customer?{" "}
          <button
            type="button"
            onClick={() => setShowLogin(!showLogin)}
          >
            Click here to login
          </button>
        </div>

        {showLogin && (
          <div className="checkout-notice-panel">
            <Form>
              <Row className="g-3">
                <Col md={6}>
                  <Form.Control
                    type="text"
                    placeholder="Username or email"
                  />
                </Col>

                <Col md={6}>
                  <Form.Control
                    type="password"
                    placeholder="Password"
                  />
                </Col>

                <Col xs={12}>
                  <Button type="button" className="checkout-pink-button">
                    Login
                  </Button>
                </Col>
              </Row>
            </Form>
          </div>
        )}

        {/* COUPON NOTICE */}

        <div className="checkout-notice">
          Have a coupon?{" "}
          <button
            type="button"
            onClick={() => setShowCoupon(!showCoupon)}
          >
            Click here to enter your code
          </button>
        </div>

        {showCoupon && (
          <div className="checkout-notice-panel">
            <p>If you have a coupon code, enter it below.</p>

            <div className="checkout-coupon-form">
              <Form.Control
                type="text"
                placeholder="Coupon code"
              />

              <Button type="button" className="checkout-pink-button">
                Apply Coupon
              </Button>
            </div>
          </div>
        )}

        <Form className="checkout-form">

          {/* BILLING DETAILS */}

          <Row className="g-5">

            <Col lg={12}>
              <h3 className="checkout-section-title">
                Billing Details
              </h3>

              <h5 className="checkout-subtitle">
                Personal Information
              </h5>
            </Col>

            {/* FIRST NAME */}

            <Col md={6}>
              <Form.Group className="checkout-field">
                <Form.Label>First name</Form.Label>
                <div className="checkout-input-wrap">
                  <Form.Control
                    type="text"
                    placeholder="First name"
                  />
                  <FaUser />
                </div>
              </Form.Group>
            </Col>

            {/* LAST NAME */}

            <Col md={6}>
              <Form.Group className="checkout-field">
                <Form.Label>Last name</Form.Label>
                <div className="checkout-input-wrap">
                  <Form.Control
                    type="text"
                    placeholder="Last name"
                  />
                  <FaUser />
                </div>
              </Form.Group>
            </Col>

            {/* EMAIL */}

            <Col md={6}>
              <Form.Group className="checkout-field">
                <Form.Label>Email address</Form.Label>
                <div className="checkout-input-wrap">
                  <Form.Control
                    type="email"
                    placeholder="Email address"
                  />
                  <FaEnvelope />
                </div>
              </Form.Group>
            </Col>

            {/* PHONE */}

            <Col md={6}>
              <Form.Group className="checkout-field">
                <Form.Label>Phone number</Form.Label>
                <div className="checkout-input-wrap">
                  <Form.Control
                    type="tel"
                    placeholder="Phone number"
                  />
                  <FaPhone />
                </div>
              </Form.Group>
            </Col>

            {/* COMPANY */}

            <Col md={6}>
              <Form.Group className="checkout-field">
                <Form.Label>Company name (optional)</Form.Label>
                <div className="checkout-input-wrap">
                  <Form.Control
                    type="text"
                    placeholder="Company name"
                  />
                  <FaBuilding />
                </div>
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="checkout-field">
                <Form.Label>Company address (optional)</Form.Label>
                <div className="checkout-input-wrap">
                  <Form.Control
                    type="text"
                    placeholder="Company address"
                  />
                  <FaMapMarkerAlt />
                </div>
              </Form.Group>
            </Col>

            {/* COUNTRY */}

            <Col md={12}>
              <Form.Group className="checkout-field">
                <Form.Label>Country</Form.Label>

                <Form.Select defaultValue="">
                  <option value="" disabled>
                    Select Country
                  </option>
                  <option value="India">India</option>
                  <option value="United States">United States</option>
                  <option value="United Kingdom">United Kingdom</option>
                  <option value="Canada">Canada</option>
                  <option value="Australia">Australia</option>
                </Form.Select>
              </Form.Group>
            </Col>

            {/* ADDRESS */}

            <Col md={12}>
              <h5 className="checkout-subtitle">
                Address
              </h5>
            </Col>

            <Col md={6}>
              <Form.Group className="checkout-field">
                <Form.Control
                  type="text"
                  placeholder="House number and street name"
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="checkout-field">
                <Form.Control
                  type="text"
                  placeholder="Apartment, suite, unit etc. (optional)"
                />
              </Form.Group>
            </Col>

            {/* CITY STATE ZIP */}

            <Col md={4}>
              <Form.Group className="checkout-field">
                <Form.Label>Town / City</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="City"
                />
              </Form.Group>
            </Col>

            <Col md={4}>
              <Form.Group className="checkout-field">
                <Form.Label>State</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="State"
                />
              </Form.Group>
            </Col>

            <Col md={4}>
              <Form.Group className="checkout-field">
                <Form.Label>Zip</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Zip"
                />
              </Form.Group>
            </Col>

            {/* CREATE ACCOUNT */}

            <Col md={12}>
              <Form.Check
                type="checkbox"
                label="Create an account?"
                checked={createAccount}
                onChange={(e) => setCreateAccount(e.target.checked)}
                className="checkout-checkbox"
              />
            </Col>

            {/* ORDER NOTES */}

            <Col md={12}>
              <Form.Group className="checkout-field">
                <Form.Label>Order Notes (optional)</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={4}
                  placeholder="Notes about your order, e.g. special notes for delivery."
                />
              </Form.Group>
            </Col>

          </Row>

          {/* PAYMENT AND CART TOTALS */}

          <Row className="g-5 checkout-bottom-section">

            {/* PAYMENT METHOD */}

            <Col lg={6}>
              <h3 className="checkout-section-title">
                Payment Method
              </h3>

              <div className="checkout-payment-box">

                <Form.Check
                  type="radio"
                  name="payment"
                  id="check-payment"
                  label="Check payments"
                  checked={paymentMethod === "check"}
                  onChange={() => setPaymentMethod("check")}
                />

                <div className="checkout-payment-option">
                  <Form.Check
                    type="radio"
                    name="payment"
                    id="cash-payment"
                    label="Cash on delivery"
                    checked={paymentMethod === "cod"}
                    onChange={() => setPaymentMethod("cod")}
                  />

                  {paymentMethod === "cod" && (
                    <p>Pay with cash upon delivery.</p>
                  )}
                </div>

                <div className="checkout-payment-option">
                  <Form.Check
                    type="radio"
                    name="payment"
                    id="paypal-payment"
                    label="PayPal"
                    checked={paymentMethod === "paypal"}
                    onChange={() => setPaymentMethod("paypal")}
                  />
                </div>

              </div>

              <p className="checkout-privacy">
                Your personal data will be used to process your order,
                support your experience throughout this website, and
                for other purposes described in our privacy policy.
              </p>

              <Button
                type="button"
                className="checkout-place-order"
              >
                PLACE ORDER
              </Button>
            </Col>

            {/* CART TOTALS */}

            <Col lg={6}>
              <h3 className="checkout-section-title">
                Cart Totals
              </h3>

              <div className="checkout-order-summary">

                {cartItems.length > 0 ? (
                  cartItems.map((item) => (
                    <div
                      className="checkout-summary-row"
                      key={item.id}
                    >
                      <span>
                        {item.name} Ã— {item.quantity || 1}
                      </span>

                      <strong>
                        ${(getPrice(item.price) * Number(item.quantity || 1)).toFixed(2)}
                      </strong>
                    </div>
                  ))
                ) : (
                  <p className="checkout-empty-cart">
                    Your cart is empty.
                  </p>
                )}

                <div className="checkout-summary-row">
                  <span>Shipping and Handling</span>
                  <strong>${shipping.toFixed(2)}</strong>
                </div>

                <div className="checkout-summary-row">
                  <span>Vat</span>
                  <strong>${vat.toFixed(2)}</strong>
                </div>

                <div className="checkout-summary-row checkout-total-row">
                  <strong>Order Total</strong>
                  <strong>${orderTotal.toFixed(2)}</strong>
                </div>

              </div>
            </Col>

          </Row>

        </Form>
      </Container>
    </main>
  );
}

export default Checkout;
