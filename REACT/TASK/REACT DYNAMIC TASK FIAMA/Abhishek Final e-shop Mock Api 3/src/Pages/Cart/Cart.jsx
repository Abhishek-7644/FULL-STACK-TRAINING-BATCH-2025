import { formatCurrency } from "../../utils/formatters";
import { calculatePricing, getVatLabel } from "../../utils/pricing";

import EmptyState from "../../Components/Common/EmptyState";
import { getNextQuantity } from "../../utils/cartHelpers";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { Container, Table, Button, Form, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaPlus, FaMinus, FaTrash } from "react-icons/fa";
import {
  removeFromCart,
  setQuantity,
  clearCart,
} from "../../Redux/Features/CartSlice";
import { toast } from "react-toastify";
import Breadcrumb from "../../Components/Common/Breadcrumb";
import { applyCoupon, clearCoupon } from "../../Redux/Features/CouponSlice";
export default function Cart() {
  const items = useSelector((s) => s.cart.items);
  const dispatch = useDispatch();
  const couponState = useSelector((s) => s.coupon);
  const [couponInput, setCouponInput] = useState(couponState.code);
  const applied = couponState.discountPercent > 0;
  const discountPercent = couponState.discountPercent;
  const coupon = couponState.code;
  const subtotal = items.reduce((n, p) => n + Number(p.price) * p.quantity, 0);
  const { discount, vat, shipping, total } = calculatePricing(subtotal, applied ? discountPercent : 0);
  const updateQuantity = (product, change) => {
    const nextQuantity = getNextQuantity(product, change);
    dispatch(
      setQuantity({
        id: product.id,
        quantity: nextQuantity,
      }),
    );
  };
  return (
    <>
      <Breadcrumb title="Shopping Cart" />
      <Container className="section-space">
        {!items.length ? (
          <EmptyState
            title="Your cart is currently empty"
            description="Discover electronics, accessories and everyday essentials."
          >
            <Button as={Link} to="/shop" className="btn-rose">
              Return to shop
            </Button>
          </EmptyState>
        ) : (
          <>
            <div className="table-responsive">
              <Table className="cart-table" hover>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Subtotal</th>
                    <th>Remove</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((p) => (
                    <tr key={p.id}>
                      <td>
                        <div className="cart-product">
                          <img
                            src={p.thumbnail || p.images?.[0]}
                            alt={p.title}
                          />
                          <Link to={`/product/${p.id}`}>{p.title}</Link>
                        </div>
                      </td>
                      <td>{formatCurrency(p.price)}</td>
                      <td>
                        <div className="cart-quantity-controls">
                          <button
                            type="button"
                            aria-label={`Decrease ${p.title} quantity`}
                            onClick={() => updateQuantity(p, -1)}
                            disabled={p.quantity <= 1}
                          >
                            <FaMinus />
                          </button>
                          <span>{p.quantity}</span>
                          <button
                            type="button"
                            aria-label={`Increase ${p.title} quantity`}
                            onClick={() => updateQuantity(p, 1)}
                            disabled={
                              p.stock !== undefined &&
                              Number(p.stock) >= 0 &&
                              p.quantity >= Number(p.stock)
                            }
                          >
                            <FaPlus />
                          </button>
                        </div>
                      </td>
                      <td>{formatCurrency(Number(p.price) * p.quantity)}</td>
                      <td>
                        <button
                          type="button"
                          className="cart-delete-button"
                          aria-label={`Remove ${p.title} from cart`}
                          onClick={() => {
                            dispatch(removeFromCart(p.id));
                            toast.info("Product removed");
                          }}
                        >
                          <FaTrash />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
            <div className="cart-actions">
              <Button
                variant="outline-secondary"
                onClick={() => {
                  dispatch(clearCart());
                  dispatch(clearCoupon());
                  setCouponInput("");
                  toast.info("Cart cleared");
                }}
              >
                Clear Cart
              </Button>
              <Button as={Link} to="/shop" variant="outline-secondary">
                Continue Shopping
              </Button>
            </div>
            <Row className="justify-content-between mt-5 g-4">
              <Col md={6} lg={5}>
                <div className="coupon-box">
                  <h4>Coupon code</h4>
                  <p>
                    Enter <b>FIAMA1</b> to <b>FIAMA10</b> to get the matching
                    percentage discount.
                  </p>
                  <div className="d-flex gap-2">
                    <Form.Control
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Coupon code"
                    />
                    <Button
                      variant="outline-secondary"
                      onClick={() => {
                        const normalized = couponInput.trim().toUpperCase();
                        const match = normalized.match(/^FIAMA(10|[1-9])$/);
                        if (match) {
                          const percent = Number(match[1]);
                          dispatch(
                            applyCoupon({
                              code: normalized,
                              discountPercent: percent,
                            }),
                          );
                          toast.success(`${percent}% coupon applied`);
                        } else {
                          dispatch(clearCoupon());
                          toast.error("Invalid coupon. Use FIAMA1 to FIAMA10");
                        }
                      }}
                    >
                      Apply Coupon
                    </Button>
                    {applied && (
                      <Button
                        variant="outline-danger"
                        onClick={() => {
                          dispatch(clearCoupon());
                          setCouponInput("");
                          toast.info("Coupon removed successfully");
                        }}
                      >
                        Remove Coupon
                      </Button>
                    )}
                  </div>
                  {applied && (
                    <small className="stock-note">
                      {coupon} applied successfully
                    </small>
                  )}
                </div>
              </Col>
              <Col md={5} lg={4}>
                <div className="cart-total">
                  <h3>Cart totals</h3>
                  <div>
                    <span>Subtotal</span>
                    <b>{formatCurrency(subtotal)}</b>
                  </div>
                  {applied && (
                    <div>
                      <span>Discount ({discountPercent}%)</span>
                      <b>-{formatCurrency(discount)}</b>
                    </div>
                  )}
                  <div>
                    <span>{getVatLabel()}</span>
                    <b>{formatCurrency(vat)}</b>
                  </div>
                  <div>
                    <span>Shipping</span>
                    <b>{shipping === 0 ? "Free" : formatCurrency(shipping)}</b>
                  </div>
                  <div className="total-line">
                    <span>Grand Total</span>
                    <b>{formatCurrency(total)}</b>
                  </div>
                  <Button as={Link} to="/checkout" className="btn-rose w-100">
                    Proceed to Checkout
                  </Button>
                </div>
              </Col>
            </Row>
          </>
        )}
      </Container>
    </>
  );
}



