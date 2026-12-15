import { formatCurrency } from "../../utils/formatters";
import { calculatePricing, getVatLabel } from "../../utils/pricing";

import { getNextQuantity } from "../../utils/cartHelpers";
import { useState } from "react";
import {
  Container,
  Navbar,
  Nav,
  NavDropdown,
  Form,
  FormControl,
  Button,
  Modal,
  Table,
} from "react-bootstrap";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  FaHeart,
  FaShoppingBag,
  FaSearch,
  FaUser,
  FaPlus,
  FaMinus,
  FaTrash,
  FaExchangeAlt,
  FaTimes,
} from "react-icons/fa";
import { setQuantity, removeFromCart } from "../../Redux/Features/CartSlice";
import {
  removeFromCompare,
  clearCompare,
} from "../../Redux/Features/CompareSlice";
import { toast } from "react-toastify";
export default function Header() {
  const [q, setQ] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const cart = useSelector((s) => s.cart.items);
  const wish = useSelector((s) => s.wishlist.items);
  const compareItems = useSelector((s) => s.compare.items);
  const couponState = useSelector((s) => s.coupon);
  const user = useSelector((s) => s.auth.user);
  const isAdmin = user?.role === "admin";
  const requireLogin = () => {
    if (user) return true;
    toast.info("Please login to use this feature");
    navigate("/login", { state: { from: location } });
    return false;
  };
  const count = cart.reduce((n, x) => n + x.quantity, 0);
  const subtotal = cart.reduce((n, x) => n + Number(x.price) * x.quantity, 0);
  const { discount, vat, shipping, total } = calculatePricing(subtotal, couponState.discountPercent);
  const search = (e) => {
    e.preventDefault();
    navigate(`/shop?q=${encodeURIComponent(q)}`);
  };
  const updateQuantity = (item, change) => {
    const nextQuantity = getNextQuantity(item, change);
    dispatch(
      setQuantity({
        id: item.id,
        quantity: nextQuantity,
      }),
    );
  };
  return (
    <>
      <div className="top-strip">
        <Container className="d-flex justify-content-between align-items-center">
          <span className="currency-wrap">
            Currency:{" "}
            <select aria-label="Currency" defaultValue="USD">
              <option>USD</option>
              <option>INR</option>
              <option>EUR</option>
              <option>GBP</option>
            </select>
          </span>
          <span>
            DISCOVER PRODUCTS FOR EVERYDAY LIVING{" "}
            <span className="top-divider">|</span>{" "}
            {isAdmin ? (
              <Link to="/admin/orders">Admin Dashboard</Link>
            ) : (
              <Link to="/account">My Account</Link>
            )}
          </span>
        </Container>
      </div>
      <div className="header-main">
        <Container className="header-main-inner">
          <Link to="/" className="brand-mark">
            eshop<span>.</span>
            <small>SMART SHOPPING</small>
          </Link>
          <Form className="header-search" onSubmit={search}>
            <FormControl
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search products, electronics..."
              aria-label="Search products"
            />
            <Button type="submit" aria-label="Search">
              <FaSearch />
            </Button>
          </Form>
          <div className="header-actions">
            {isAdmin ? (
              <Link to="/admin/orders" aria-label="Admin dashboard">
                <FaUser />
                <small>Admin</small>
              </Link>
            ) : (
              <Link to="/account" aria-label="My account">
                <FaUser />
                <small>Account</small>
              </Link>
            )}
            {!isAdmin && (
              <Link
                to="/wishlist"
                aria-label="Wishlist"
                className="action-count"
              >
                <FaHeart />
                <b>{wish.length}</b>
                <small>Wishlist</small>
              </Link>
            )}
            {!isAdmin && (
              <button
                type="button"
                aria-label="Compare products"
                className="header-compare-trigger action-count"
                onClick={() => { if (requireLogin()) setCompareOpen(true); }}
              >
                <FaExchangeAlt />
                <b>{compareItems.length}</b>
                <small>Compare</small>
              </button>
            )}
            {!isAdmin && (
              <div className={`mini-cart-wrap ${cartOpen ? "is-open" : ""}`}>
                <button
                  type="button"
                  aria-label="Toggle cart"
                  aria-expanded={cartOpen}
                  className="header-cart-trigger action-count"
                  onClick={() => { if (requireLogin()) setCartOpen((open) => !open); }}
                >
                  <FaShoppingBag />
                  <b>{count}</b>
                  <small>My Cart</small>
                </button>
                <div className="mini-cart-panel">
                  <h6>Your Cart</h6>
                  {cart.length ? (
                    <>
                      <div className="mini-cart-list">
                        {cart.slice(0, 4).map((item) => (
                          <div className="mini-cart-item" key={item.id}>
                            <img
                              src={item.thumbnail || item.images?.[0]}
                              alt={item.title}
                            />
                            <div className="mini-cart-info">
                              <span className="mini-cart-title">
                                {item.title}
                              </span>
                              <small className="mini-cart-price">
                                {formatCurrency(item.price)} each
                              </small>
                              <div className="mini-cart-controls">
                                <button
                                  type="button"
                                  aria-label={`Decrease ${item.title} quantity`}
                                  onClick={() => updateQuantity(item, -1)}
                                  disabled={item.quantity <= 1}
                                >
                                  <FaMinus />
                                </button>
                                <span>{item.quantity}</span>
                                <button
                                  type="button"
                                  aria-label={`Increase ${item.title} quantity`}
                                  onClick={() => updateQuantity(item, 1)}
                                  disabled={
                                    item.stock !== undefined &&
                                    Number(item.stock) >= 0 &&
                                    item.quantity >= Number(item.stock)
                                  }
                                >
                                  <FaPlus />
                                </button>
                                <button
                                  type="button"
                                  className="mini-cart-delete"
                                  aria-label={`Remove ${item.title}`}
                                  onClick={() =>
                                    dispatch(removeFromCart(item.id))
                                  }
                                >
                                  <FaTrash />
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                        {cart.length > 4 && (
                          <p className="mini-cart-more">
                            + {cart.length - 4} more products in your cart
                          </p>
                        )}
                      </div>
                      <div className="mini-cart-summary">
                        <div>
                          <span>Subtotal</span>
                          <b>{formatCurrency(subtotal)}</b>
                        </div>

                        {discount > 0 && (
                          <div>
                            <span>
                              Discount ({couponState.discountPercent}%)
                            </span>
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
                        <div className="mini-cart-grand-total">
                          <strong>Total</strong>
                          <strong>{formatCurrency(total)}</strong>
                        </div>
                      </div>
                    </>
                  ) : (
                    <p>Your cart is empty.</p>
                  )}
                  <div className="mini-cart-links">
                    <Link
                      to="/cart"
                      className="mini-cart-link"
                      onClick={() => setCartOpen(false)}
                    >
                      View Cart
                    </Link>
                    <Link
                      to="/checkout"
                      className="mini-cart-link filled"
                      onClick={() => setCartOpen(false)}
                    >
                      Checkout
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Container>
      </div>
      <Modal
        show={compareOpen}
        onHide={() => setCompareOpen(false)}
        centered
        size="xl"
        className="fiama-compare-modal"
      >
        <Modal.Header closeButton>
          <Modal.Title>Compare Products ({compareItems.length}/4)</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {compareItems.length < 2 ? (
            <div className="text-center py-4">
              <p>
                Add at least two products using the compare icon on product
                cards.
              </p>
              <Button
                className="btn-rose"
                onClick={() => setCompareOpen(false)}
              >
                Continue Shopping
              </Button>
            </div>
          ) : (
            <div className="table-responsive">
              <Table bordered className="compare-table align-middle">
                <tbody>
                  <tr>
                    <th>Product</th>
                    {compareItems.map((item) => (
                      <td key={item.id}>
                        <div className="compare-product-cell">
                          <img
                            src={item.thumbnail || item.images?.[0]}
                            alt={item.title}
                          />
                          <strong>{item.title}</strong>
                          <button
                            type="button"
                            aria-label={`Remove ${item.title} from comparison`}
                            onClick={() => dispatch(removeFromCompare(item.id))}
                          >
                            <FaTimes />
                          </button>
                        </div>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th>Price</th>
                    {compareItems.map((item) => (
                      <td key={item.id}>{formatCurrency(item.price)}</td>
                    ))}
                  </tr>
                  <tr>
                    <th>Brand</th>
                    {compareItems.map((item) => (
                      <td key={item.id}>{item.brand || "\u2014"}</td>
                    ))}
                  </tr>
                  <tr>
                    <th>Category</th>
                    {compareItems.map((item) => (
                      <td key={item.id}>{item.category || "\u2014"}</td>
                    ))}
                  </tr>
                  <tr>
                    <th>Rating</th>
                    {compareItems.map((item) => (
                      <td key={item.id}>
                        {Number(item.rating || 0).toFixed(1)} / 5
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th>Availability</th>
                    {compareItems.map((item) => (
                      <td key={item.id}>
                        {Number(item.stock) > 0
                          ? `In Stock (${item.stock})`
                          : "Out of Stock"}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </Table>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="outline-secondary"
            disabled={!compareItems.length}
            onClick={() => {
              dispatch(clearCompare());
              toast.info("Comparison cleared");
            }}
          >
            Clear Comparison
          </Button>
          <Button className="btn-rose" onClick={() => setCompareOpen(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
      <Navbar expand="lg" className="site-navbar">
        <Container>
          <Navbar.Toggle aria-controls="main-nav" />
          <Navbar.Collapse id="main-nav">
            <Nav className="mx-auto">
              <Nav.Link as={NavLink} to="/" end>
                Home
              </Nav.Link>
              <NavDropdown title="Shop" id="shop-nav">
                <NavDropdown.Item as={Link} to="/shop">
                  Shop All
                </NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/shop/left-sidebar">
                  Shop Left Sidebar
                </NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/shop/right-sidebar">
                  Shop Right Sidebar
                </NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/shop/grid">
                  Shop Grid
                </NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/product/1">
                  Shop Details
                </NavDropdown.Item>
              </NavDropdown>
              <NavDropdown title="Other Pages" id="other-nav">
                {isAdmin ? (
                  <NavDropdown.Item as={Link} to="/admin/orders">
                    Admin Dashboard
                  </NavDropdown.Item>
                ) : (
                  <>
                    <NavDropdown.Item as={Link} to="/account">
                      My Account
                    </NavDropdown.Item>
                    <NavDropdown.Item as={Link} to="/login">
                      Login
                    </NavDropdown.Item>
                    <NavDropdown.Item as={Link} to="/register">
                      Register
                    </NavDropdown.Item>
                    <NavDropdown.Item as={Link} to="/cart">
                      Cart
                    </NavDropdown.Item>
                    <NavDropdown.Item as={Link} to="/wishlist">
                      Wishlist
                    </NavDropdown.Item>
                    <NavDropdown.Item as={Link} to="/checkout">
                      Checkout
                    </NavDropdown.Item>
                  </>
                )}
              </NavDropdown>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
}


