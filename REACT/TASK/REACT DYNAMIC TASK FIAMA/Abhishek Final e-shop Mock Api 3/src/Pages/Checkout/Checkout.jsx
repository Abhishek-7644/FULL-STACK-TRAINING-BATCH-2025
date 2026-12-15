




import { useState, forwardRef } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { useNavigate, Link } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaGlobe,
  FaBuilding,
  FaMapMarkerAlt,
  FaPencilAlt,
  FaCcPaypal,
  FaCcVisa,
  FaCcMastercard,
  FaCcAmex,
  FaCcDiscover,
} from "react-icons/fa";

import { formatCurrency } from "../../utils/formatters";
import { calculatePricing, getVatLabel } from "../../utils/pricing";

import EmptyState from "../../Components/Common/EmptyState";
import Breadcrumb from "../../Components/Common/Breadcrumb";

import { addOrderFromApi } from "../../Redux/Features/OrderSlice";
import { orderService } from "../../services/orderService";
import { clearCart } from "../../Redux/Features/CartSlice";
import {
  applyCoupon,
  clearCoupon,
} from "../../Redux/Features/CouponSlice";

import { toast } from "react-toastify";

// Reusable input with icon
const CheckoutInput = forwardRef(function CheckoutInput(
  { icon: Icon, ...props },
  ref
) {
  return (
    <div className="checkout-input-icon">
      <Form.Control {...props} ref={ref} />
      {Icon && <Icon />}
    </div>
  );
});

export default function Checkout() {
  const couponState = useSelector((s) => s.coupon);
  const items = useSelector((s) => s.cart.items);
  const user = useSelector((s) => s.auth.user);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [couponInput, setCouponInput] = useState(couponState.code);
  const [showCoupon, setShowCoupon] = useState(false);

  const coupon = couponState.code;
  const discountPercent = couponState.discountPercent;
  const applied = discountPercent > 0;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: user?.email || "",
      firstName:
        user?.billingAddress?.firstName || user?.firstName || "",
      lastName:
        user?.billingAddress?.lastName || user?.lastName || "",
      phone:
        user?.billingAddress?.phone || user?.phone || "",
      address: user?.billingAddress?.address || "",
      city: user?.billingAddress?.city || "",
      state: user?.billingAddress?.state || "",
      postcode: user?.billingAddress?.postcode || "",
      country: user?.billingAddress?.country || "India",
      paymentMethod: "cash",
    },
  });

  // Price calculations
  const subtotal = items.reduce(
    (n, p) => n + Number(p.price) * p.quantity,
    0
  );

  const { discount, vat, shipping, total } = calculatePricing(subtotal, applied ? discountPercent : 0);

  // Coupon handler
  const handleCoupon = () => {
    const normalized = couponInput.trim().toUpperCase();
    const match = normalized.match(/^FIAMA(10|[1-9])$/);

    if (match) {
      const percent = Number(match[1]);

      dispatch(
        applyCoupon({
          code: normalized,
          discountPercent: percent,
        })
      );

      toast.success(`${percent}% coupon applied`);
    } else {
      dispatch(clearCoupon());
      toast.error("Invalid coupon. Use FIAMA1 to FIAMA10");
    }
  };

  // Place order
  const submit = async (data) => {
    if (!items.length) {
      toast.error("Your cart is empty");
      return;
    }
    try {
      const savedOrder = await orderService.createOrder({
        userId: user?.id ?? user?.userId ?? data.email,
        customer: { ...data, userId: user?.id ?? user?.userId ?? data.email },
        items,
        subtotal,
        discount,
        discountPercent: applied ? discountPercent : 0,
        couponCode: applied ? coupon.trim().toUpperCase() : "",
        vat,
        shipping,
        total,
        paymentMethod: data.paymentMethod,
      });
      dispatch(addOrderFromApi(savedOrder));
      dispatch(clearCart());
      dispatch(clearCoupon());
      toast.success("Demo order placed successfully");
      navigate("/account");
    } catch (error) {
      console.error("Order creation API error:", error);
      toast.error("Order could not be placed. Please try again.");
    }
  };

  return (
    <>
      <Breadcrumb title="Checkout" />

      <Container className="section-space fiama-checkout-container">
        {!items.length ? (
          <EmptyState title="No items to checkout">
            <Button as={Link} to="/shop" className="btn-rose">
              Continue Shopping
            </Button>
          </EmptyState>
        ) : (
          <Form onSubmit={handleSubmit(submit)}>

            {/* LOGIN AND COUPON NOTICES */}
            <div className="checkout-notices">
              <div className="checkout-notice">
                Returning customer?{" "}
                <Link to="/login">Click here to login</Link>
              </div>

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
                <div className="checkout-coupon">
                  <Form.Control
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Coupon code"
                  />

                  <Button type="button" onClick={handleCoupon}>
                    Apply Coupon
                  </Button>
                </div>
              )}

              {applied && (
                <div className="checkout-coupon-success">
                  <small>
                    {coupon} applied successfully ({discountPercent}% discount)
                  </small>
                  <Button
                    type="button"
                    variant="outline-danger"
                    size="sm"
                    onClick={() => {
                      dispatch(clearCoupon());
                      setCouponInput("");
                      toast.info("Coupon removed successfully");
                    }}
                  >
                    Remove Coupon
                  </Button>
                </div>
              )}
            </div>

            {/* BILLING DETAILS */}
            <div className="checkout-billing">
              <h3 className="checkout-section-title">
                Billing Details
              </h3>

              <div className="checkout-billing-box">
                <h5>Personal Information</h5>

                <Row className="gx-4">
                  {/* First Name */}
                  <Col md={6}>
                    <Form.Group className="checkout-field">
                      <CheckoutInput
                        icon={FaUser}
                        placeholder="First name *"
                        {...register("firstName", {
                          required: "First name is required",
                        })}
                      />
                      <small className="field-error">
                        {errors.firstName?.message}
                      </small>
                    </Form.Group>
                  </Col>

                  {/* Last Name */}
                  <Col md={6}>
                    <Form.Group className="checkout-field">
                      <CheckoutInput
                        icon={FaUser}
                        placeholder="Last name *"
                        {...register("lastName", {
                          required: "Last name is required",
                        })}
                      />
                      <small className="field-error">
                        {errors.lastName?.message}
                      </small>
                    </Form.Group>
                  </Col>

                  {/* Email */}
                  <Col md={6}>
                    <Form.Group className="checkout-field">
                      <CheckoutInput
                        icon={FaEnvelope}
                        type="email"
                        placeholder="Email address *"
                        {...register("email", {
                          required: "Email is required",
                          pattern: {
                            value: /^\S+@\S+\.\S+$/,
                            message: "Enter a valid email",
                          },
                        })}
                      />
                      <small className="field-error">
                        {errors.email?.message}
                      </small>
                    </Form.Group>
                  </Col>

                  {/* Phone */}
                  <Col md={6}>
                    <Form.Group className="checkout-field">
                      <CheckoutInput
                        icon={FaPhone}
                        type="tel"
                        placeholder="Phone number *"
                        {...register("phone", {
                          required: "Phone number is required",
                        })}
                      />
                      <small className="field-error">
                        {errors.phone?.message}
                      </small>
                    </Form.Group>
                  </Col>

                  {/* Company */}
                  <Col md={6}>
                    <Form.Group className="checkout-field">
                      <CheckoutInput
                        icon={FaBuilding}
                        placeholder="Company name (optional)"
                        {...register("company")}
                      />
                    </Form.Group>
                  </Col>

                  {/* Company Address */}
                  <Col md={6}>
                    <Form.Group className="checkout-field">
                      <CheckoutInput
                        icon={FaGlobe}
                        placeholder="Company address (optional)"
                        {...register("companyAddress")}
                      />
                    </Form.Group>
                  </Col>

                  {/* Country */}
                  <Col md={12}>
                    <Form.Group className="checkout-field checkout-country">
                      <Form.Label>Country</Form.Label>
                      <CheckoutInput
                        icon={FaGlobe}
                        placeholder="Country"
                        {...register("country", {
                          required: "Country is required",
                        })}
                      />
                      <small className="field-error">
                        {errors.country?.message}
                      </small>
                    </Form.Group>
                  </Col>

                  {/* Street Address */}
                  <Col md={6}>
                    <Form.Group className="checkout-field">
                      <CheckoutInput
                        icon={FaMapMarkerAlt}
                        placeholder="House number and street name *"
                        {...register("address", {
                          required: "Address is required",
                        })}
                      />
                      <small className="field-error">
                        {errors.address?.message}
                      </small>
                    </Form.Group>
                  </Col>

                  {/* Apartment */}
                  <Col md={6}>
                    <Form.Group className="checkout-field">
                      <CheckoutInput
                        icon={FaBuilding}
                        placeholder="Apartment, suite, unit etc. (optional)"
                        {...register("address2")}
                      />
                    </Form.Group>
                  </Col>

                  {/* City */}
                  <Col md={4}>
                    <Form.Group className="checkout-field">
                      <Form.Label>Town / City</Form.Label>
                      <CheckoutInput
                        placeholder="City *"
                        {...register("city", {
                          required: "City is required",
                        })}
                      />
                      <small className="field-error">
                        {errors.city?.message}
                      </small>
                    </Form.Group>
                  </Col>

                  {/* State */}
                  <Col md={4}>
                    <Form.Group className="checkout-field">
                      <Form.Label>State</Form.Label>
                      <CheckoutInput
                        placeholder="State *"
                        {...register("state", {
                          required: "State is required",
                        })}
                      />
                      <small className="field-error">
                        {errors.state?.message}
                      </small>
                    </Form.Group>
                  </Col>

                  {/* ZIP */}
                  <Col md={4}>
                    <Form.Group className="checkout-field">
                      <Form.Label>Zip</Form.Label>
                      <CheckoutInput
                        placeholder="Zip *"
                        {...register("postcode", {
                          required: "Postcode is required",
                        })}
                      />
                      <small className="field-error">
                        {errors.postcode?.message}
                      </small>
                    </Form.Group>
                  </Col>

                  {/* Create Account */}
                  <Col md={12}>
                    <Form.Check
                      type="checkbox"
                      label="Create an account?"
                      className="checkout-account-check"
                    />
                  </Col>

                  {/* Order Notes */}
                  <Col md={12}>
                    <Form.Group className="checkout-field checkout-notes">
                      <Form.Label>Order Notes (optional)</Form.Label>
                      <CheckoutInput
                        as="textarea"
                        rows={4}
                        icon={FaPencilAlt}
                        placeholder="Notes about your order, e.g. special notes for delivery."
                        {...register("orderNotes")}
                      />
                    </Form.Group>
                  </Col>
                </Row>
              </div>
            </div>

            {/* PAYMENT AND TOTALS */}
            <Row className="checkout-bottom-row">
{/* PAYMENT METHOD */}
<Col lg={7}>
  <div className="checkout-payment">
    <h3 className="checkout-section-title">
      Payment Method
    </h3>
    <div className="checkout-payment-box">
      <div className="checkout-payment-item">
        <Form.Check
          type="radio"
          id="payment-bank"
          label="Check payments"
          value="bank"
          {...register("paymentMethod", { required: true })}
        />
      </div>
      <div className="checkout-payment-item checkout-payment-option">
        <Form.Check
          type="radio"
          id="payment-cash"
          label="Cash on delivery"
          value="cash"
          {...register("paymentMethod", { required: true })}
        />
        <p className="checkout-payment-description">
          Pay with cash upon delivery.
        </p>
      </div>
      <div className="checkout-payment-item checkout-paypal-row">
        <Form.Check
          type="radio"
          id="payment-paypal"
          label="PayPal"
          value="paypal"
          {...register("paymentMethod", { required: true })}
        />
        <div className="checkout-payment-logos">
          <FaCcPaypal />
          <FaCcVisa />
          <FaCcMastercard />
          <FaCcAmex />
          <FaCcDiscover />
        </div>
      </div>
    </div>
    <p className="checkout-privacy">
      Your personal data will be used to process your order,
      support your experience throughout this website, and
      for other purposes described in our privacy policy.
    </p>
    <Button
      type="submit"
      className="checkout-place-order"
    >
      Place Order
    </Button>
    <p className="payment-note">
      Demo checkout only. No real payment is collected.
    </p>
  </div>
</Col>

              {/* CART TOTALS */}
              <Col lg={5}>
                <div className="checkout-order-summary">
                  <h3 className="checkout-section-title">
                    Cart Totals
                  </h3>

                  {items.map((p) => (
                    <div className="checkout-total-row" key={p.id}>
                      <span>
                        {p.title} Ã— {p.quantity}
                      </span>
                      <b>
                        {formatCurrency(p.price * p.quantity)}
                      </b>
                    </div>
                  ))}

                  <div className="checkout-total-row">
                    <span>Subtotal</span>
                    <b>{formatCurrency(subtotal)}</b>
                  </div>

                  {applied && (
                    <div className="checkout-total-row">
                      <span>Discount ({discountPercent}%)</span>
                      <b>-{formatCurrency(discount)}</b>
                    </div>
                  )}

                  <div className="checkout-total-row">
                    <span>Shipping and Handling</span>
                    <b>
                      {shipping === 0
                        ? "Free"
                        : formatCurrency(shipping)}
                    </b>
                  </div>

                  <div className="checkout-total-row">
                    <span>{getVatLabel()}</span>
                    <b>{formatCurrency(vat)}</b>
                  </div>

                  <div className="checkout-total-row checkout-grand-total">
                    <span>Order Total</span>
                    <b>{formatCurrency(total)}</b>
                  </div>
                </div>
              </Col>
            </Row>
          </Form>
        )}
      </Container>
    </>
  );
}






