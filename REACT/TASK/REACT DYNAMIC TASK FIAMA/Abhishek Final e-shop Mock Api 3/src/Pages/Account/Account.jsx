import { STORAGE_KEYS } from "../../config/storageKeys";
import { SHOP_CONFIG } from "../../config/shopConfig";
import OrderStatusBadge from "../../Components/Common/OrderStatusBadge";
import {
  formatCurrency as money,
  formatDate as date,
} from "../../utils/formatters";
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Container,
  Button,
  Form,
  Row,
  Col,
  Table,
  Modal,
} from "react-bootstrap";
import { Link, useNavigate, useParams } from "react-router-dom";
import { logout, setUser } from "../../Redux/Features/AuthSlice";
import { addToCart } from "../../Redux/Features/CartSlice";
import {
  updateOrderStatus,
  deleteOrder,
  deleteOrdersByEmail,
  setOrders,
} from "../../Redux/Features/OrderSlice";
import Breadcrumb from "../../Components/Common/Breadcrumb";
import {
  FaHome,
  FaBox,
  FaDownload,
  FaMapMarkerAlt,
  FaUser,
  FaChartBar,
  FaSignOutAlt,
} from "react-icons/fa";
import { toast } from "react-toastify";
import { authService } from "../../services/authService";
import { orderService } from "../../services/orderService";
import { accountDataService } from "../../services/accountDataService";
const menu = [
  ["dashboard", "Dashboard", FaHome],
  ["orders", "Orders", FaBox],
  ["downloads", "Downloads", FaDownload],
  ["addresses", "Addresses", FaMapMarkerAlt],
  ["details", "Account Details", FaUser],
  ["reports", "Reports", FaChartBar],
];
const blankAddress = {
  firstName: "",
  lastName: "",
  address: "",
  city: "",
  state: "",
  postcode: "",
  country: "India",
  phone: "",
};
export default function Account() {
  const { section } = useParams();
  const active = menu.some(([id]) => id === section) ? section : "dashboard";
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [profile, setProfile] = useState({});
  const [billing, setBilling] = useState(blankAddress);
  const [shipping, setShipping] = useState(blankAddress);
  const [addressMode, setAddressMode] = useState("");
  const [passwordForm, setPasswordForm] = useState({
    current: "",
    next: "",
    confirm: "",
  });
  const user = useSelector((state) => state.auth.user);
  const allOrders = useSelector((state) => state.orders.items || []);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  useEffect(() => {
    if (!section || !menu.some(([id]) => id === section)) {
      navigate("/account/dashboard", { replace: true });
    }
  }, [section, navigate]);
  useEffect(() => {
    if (user) {
      setProfile({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        displayName: user.displayName || "",
        email: user.email || "",
        phone: user.phone || "",
      });
      setBilling(user.billingAddress || blankAddress);
      setShipping(user.shippingAddress || blankAddress);
    }
  }, [user]);
  const currentEmail = (user?.email || "").trim().toLowerCase();
  const currentUserId = user?.id == null ? "" : String(user.id);
  useEffect(() => {
    let active = true;
    const fetchAccountOrders = async () => {
      if (!currentUserId) {
        dispatch(setOrders([]));
        return;
      }
      try {
        const userOrders = await orderService.getOrdersByUserId(currentUserId);
        if (active) {
          dispatch(setOrders(userOrders));
        }
      } catch (error) {
        console.error("Account orders API error:", error);
        if (active) {
          toast.error("Orders could not be loaded. Please refresh.");
        }
      }
    };
    fetchAccountOrders();
    return () => {
      active = false;
    };
  }, [currentUserId, dispatch]);
  const orders = useMemo(
    () =>
      allOrders.filter(
        (order) => String(order.userId ?? "") === currentUserId,
      ),
    [allOrders, currentUserId],
  );
  const cancelOrder = async (order) => {
    if (order.status !== "Processing") return;
    if (!window.confirm("Are you sure you want to cancel this order?")) {
      return;
    }
    try {
      await orderService.updateOrder(order.id, { status: "Cancelled" }, { userId: currentUserId, email: currentEmail });
      dispatch(
        updateOrderStatus({
          id: order.id,
          email: currentEmail,
          status: "Cancelled",
        }),
      );
      toast.success("Order cancelled successfully");
    } catch (error) {
      console.error("Cancel order API error:", error);
      toast.error("Order could not be cancelled. Please try again.");
    }
  };
  const removeOrder = async (order) => {
    if (order.status !== "Cancelled") return;
    if (!window.confirm("Permanently delete this cancelled order?")) {
      return;
    }
    try {
      await orderService.deleteOrder(order.id, { userId: currentUserId, email: currentEmail });
      dispatch(deleteOrder({ id: order.id, email: currentEmail }));
      toast.success("Order deleted successfully");
    } catch (error) {
      console.error("Delete order API error:", error);
      toast.error("Order could not be deleted. Please try again.");
    }
  };
  const viewOrder = (order) => {
    setSelectedOrder(order);
  };
  const reorderOrder = (order) => {
    const savedItems = Array.isArray(order?.items) ? order.items : [];
    if (!savedItems.length) {
      toast.error("No product details found for this order");
      return;
    }
    savedItems.forEach((item) => {
      dispatch(
        addToCart({
          ...item,
          quantity: Math.max(1, Number(item.quantity) || 1),
        }),
      );
    });
    setSelectedOrder(null);
    toast.success("Order products added to your cart");
    navigate("/cart");
  };
  const saveUser = async (updated) => {
    if (!user?.id) {
      toast.error("Account ID could not be verified.");
      return false;
    }
    try {
      const savedUser = await authService.updateUser(user.id, updated);
      const safeUser = { ...savedUser };
      delete safeUser.passwordHash;
      delete safeUser.password;
      dispatch(setUser(safeUser));
      localStorage.setItem(
        STORAGE_KEYS.CURRENT_USER,
        JSON.stringify(safeUser)
      );
      return true;
    } catch (error) {
      console.error("Account update API error:", error);
      toast.error("Account details could not be saved. Please try again.");
      return false;
    }
  };
  const saveProfile = async (event) => {
    event.preventDefault();
    const normalizedEmail = String(profile.email || "").trim().toLowerCase();
    if (!normalizedEmail || !/^\S+@\S+\.\S+$/.test(normalizedEmail)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    try {
      if (normalizedEmail !== currentEmail) {
        const existingUser = await authService.getUserByEmail(normalizedEmail);
        if (existingUser && String(existingUser.id) !== String(user.id)) {
          toast.error("This email address is already registered.");
          return;
        }
      }
      const updated = {
        ...profile,
        email: normalizedEmail,
      };
      const success = await saveUser(updated);
      if (success) {
        setProfile(updated);
        toast.success("Profile updated successfully");
      }
    } catch (error) {
      console.error("Profile validation API error:", error);
      toast.error("Unable to verify the email address. Please try again.");
    }
  };  const savePassword = async (event) => {
    event.preventDefault();
    if (passwordForm.next.length < 6) {
      toast.error("New password must contain at least 6 characters");
      return;
    }
    if (passwordForm.next !== passwordForm.confirm) {
      toast.error("New password and confirmation do not match");
      return;
    }
    try {
      const matchedUser = await authService.getUserByEmail(user.email);
      if (!matchedUser || !(await authService.verifyPassword(matchedUser, passwordForm.current))) {
        toast.error("Current password is incorrect");
        return;
      }
      const updatedUser = await authService.updateUser(matchedUser.id, {
        password: passwordForm.next,
      });
      const safeUser = { ...updatedUser };
      delete safeUser.passwordHash;
      delete safeUser.password;
      dispatch(setUser(safeUser));
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(safeUser));
      setPasswordForm({ current: "", next: "", confirm: "" });
      toast.success("Password updated successfully");
    } catch (error) {
      console.error("Password update API error:", error);
      toast.error("Unable to update password. Please try again.");
    }
  };
  const saveAddress = async (event) => {
    event.preventDefault();
    if (!["billing", "shipping"].includes(addressMode)) {
      toast.error("Please select a valid address type.");
      return;
    }
    const selectedAddress =
      addressMode === "billing" ? billing : shipping;
    try {
      await accountDataService.saveAddress(
        user,
        addressMode,
        selectedAddress,
      );
      const updated =
        addressMode === "billing"
          ? { billingAddress: selectedAddress }
          : { shippingAddress: selectedAddress };
      const success = await saveUser(updated);
      if (success) {
        setAddressMode("");
        toast.success("Address saved successfully");
      } else {
        toast.error(
          "Address saved to account data, but profile sync failed. Please retry.",
        );
      }
    } catch (error) {
      console.error("Address save API error:", error);
      toast.error("Address could not be saved. Please try again.");
    }
  };

  const deleteAccount = async () => {
    if (!currentEmail) {
      toast.error("Account email could not be verified.");
      return;
    }
    if (
      !window.confirm(
        "Are you sure you want to permanently delete your account? This action cannot be undone.",
      )
    ) {
      return;
    }
    const confirmation = window.prompt(
      "Type DELETE to permanently remove your account.",
    );
    if (confirmation === null) return;
    if (confirmation.trim().toUpperCase() !== "DELETE") {
      toast.error("Account deletion cancelled. Confirmation did not match.");
      return;
    }
    try {
      const accountToDelete =
        user?.id !== undefined && user?.id !== null
          ? user
          : await authService.getUserByEmail(currentEmail);
      if (!accountToDelete?.id) {
        toast.error("Your registered account could not be found.");
        return;
      }
      // Orders, payment history and downloads are nested inside this
      // customer's account-data record. Delete that record once.
      await accountDataService.delete(accountToDelete);
      // Delete the registered user only after account data deletion succeeds.
      await authService.deleteUser(accountToDelete.id);
      const scope =
        accountToDelete.id !== undefined && accountToDelete.id !== null
          ? `user-${String(accountToDelete.id)}`
          : `email-${currentEmail}`;
      ["cart", "wishlist", "compare"].forEach((section) => {
        const key = `eshop_${encodeURIComponent(scope)}_${section}`;
        localStorage.removeItem(key);
      });
      try {
        const legacyUsers = JSON.parse(
          localStorage.getItem(STORAGE_KEYS.LEGACY_USERS) || "[]",
        );
        if (Array.isArray(legacyUsers)) {
          const remainingUsers = legacyUsers.filter(
            (item) =>
              String(item?.id) !== String(accountToDelete.id) &&
              String(item?.email || "").trim().toLowerCase() !== currentEmail,
          );
          localStorage.setItem(STORAGE_KEYS.LEGACY_USERS, JSON.stringify(remainingUsers));
        }
      } catch (storageError) {
        console.warn("Legacy user data cleanup skipped:", storageError);
      }
      dispatch(deleteOrdersByEmail(currentEmail));
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
      localStorage.removeItem(STORAGE_KEYS.LEGACY_USER);
      dispatch(logout());
      window.location.replace("/register");
    } catch (error) {
      console.error("Account deletion API error:", error);
      toast.error("Account deletion could not be completed. Please try again.");
    }
  };
  const signOut = () => {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    localStorage.removeItem(STORAGE_KEYS.LEGACY_USER);
    dispatch(logout());
    navigate("/login", { replace: true });
    toast.success("Logged out on this device.");
  };
  const downloadReceipt = (order) => {
    const products = (order.items || []).map((item) => {
      const name = item.name || item.title || "Purchased Product";
      const qty = Number(item.quantity || 1);
      const price = Number(item.price || item.discountPrice || 0);
      return `${name} | Qty: ${qty} | Price: ${money(price * qty)}`;
    });
    const receipt = [
      "FIAMA - ORDER RECEIPT",
      "--------------------------------",
      `Order ID: ${order.id}`,
      `Date: ${date(order.createdAt)}`,
      `Customer: ${user.displayName || user.email}`,
      `Email: ${user.email}`,
      "",
      "PRODUCTS",
      ...products,
      "",
      `Order Status: ${order.status || "Processing"}`,
      `Total: ${money(order.total || order.totalAmount)}`,
      "--------------------------------",
      "Thank you for shopping with us.",
    ].join("\n");
    const blob = new Blob([receipt], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Fiama-Receipt-${String(order.id).slice(0, 8)}.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };
  if (!user) {
    return (
      <>
        <Breadcrumb title="My Account" />
        <Container className="section-space text-center">
          <h3>Please login to view your account</h3>
          <Button as={Link} to="/login" className="btn-rose mt-3">
            Login
          </Button>
          <p className="mt-3">
            New customer? <Link to="/register">Create account</Link>
          </p>
        </Container>
      </>
    );
  }
  const totalSpent = orders.reduce(
    (sum, order) => sum + Number(order.total || order.totalAmount || 0),
    0,
  );
  const averageOrderValue = orders.length ? totalSpent / orders.length : 0;
  const completedOrders = orders.filter((order) =>
    ["completed", "delivered"].includes(
      String(order.status || "").toLowerCase(),
    ),
  ).length;
  const latestOrderDate = orders.length ? date(orders[0].createdAt) : "\u2014";
  return (
    <>
      <Breadcrumb title="My Account" />
      <section className="fiama-account-section">
        <Container>
          <div className="fiama-account-layout">
            <aside className="fiama-account-sidebar">
              <div className="fiama-account-user">
                <div className="fiama-account-avatar">
                  {(user.firstName || user.email || "U")
                    .charAt(0)
                    .toUpperCase()}
                </div>
                <h5>
                  {user.displayName ||
                    `${user.firstName || ""} ${user.lastName || ""}`}
                </h5>
                <small>{user.email}</small>
              </div>
              <nav className="fiama-account-vertical-menu">
                {menu.map(([id, label, Icon]) => (
                  <button
                    type="button"
                    key={id}
                    className={active === id ? "active" : ""}
                    onClick={() => {
                      navigate(`/account/${id}`);
                      setAddressMode("");
                    }}
                  >
                    <Icon /> <span>{label}</span>
                  </button>
                ))}
                <button
                  type="button"
                  className="fiama-account-logout"
                  onClick={signOut}
                >
                  <FaSignOutAlt /> <span>Logout</span>
                </button>
              </nav>
            </aside>
            <main className="fiama-account-main">
              {active === "dashboard" && (
                <>
                  <h3>Hello, {user.firstName || "Customer"}!</h3>
                  <p>
                    Welcome to your account dashboard. Manage your profile and
                    shopping activity here.
                  </p>
                  <Row className="g-3 fiama-account-stats">
                    <Col sm={6} xl={4}>
                      <div className="fiama-account-stat">
                        <span>Total Orders</span>
                        <strong>{orders.length}</strong>
                      </div>
                    </Col>
                    <Col sm={6} xl={4}>
                      <div className="fiama-account-stat">
                        <span>Total Spent</span>
                        <strong>{money(totalSpent)}</strong>
                      </div>
                    </Col>
                    <Col sm={6} xl={4}>
                      <div className="fiama-account-stat">
                        <span>Downloads</span>
                        <strong>{orders.length}</strong>
                      </div>
                    </Col>
                  </Row>
                  <h4 className="mt-4">Recent Orders</h4>
                  {orders.length ? (
                    <Table responsive className="fiama-account-table">
                      <thead>
                        <tr>
                          <th>Order</th>
                          <th>Date</th>
                          <th>Status</th>
                          <th>Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.slice(0, 5).map((order) => (
                          <tr key={order.id}>
                            <td>#{String(order.id).slice(0, 8)}</td>
                            <td>{date(order.createdAt)}</td>
                            <td>
                              <OrderStatusBadge status={order.status} />
                            </td>
                            <td>{money(order.total || order.totalAmount)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  ) : (
                    <p className="fiama-account-empty-note">
                      You have not placed any orders yet.{" "}
                      <Link to="/shop">Start shopping</Link>.
                    </p>
                  )}
                </>
              )}
              {active === "orders" && (
                <>
                  <h3>My Orders</h3>
                  {orders.length ? (
                    <Table responsive className="fiama-account-table">
                      <thead>
                        <tr>
                          <th>Order</th>
                          <th>Date</th>
                          <th>Status</th>
                          <th>Total</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.map((order) => (
                          <tr key={order.id}>
                            <td>#{String(order.id).slice(0, 8)}</td>
                            <td>{date(order.createdAt)}</td>
                            <td>
                              <OrderStatusBadge status={order.status} />
                            </td>
                            <td>{money(order.total || order.totalAmount)}</td>

                            <td>
                              <div className="d-flex flex-wrap gap-2">
                                <Button
                                  size="sm"
                                  className="btn-rose"
                                  onClick={() => setSelectedInvoice(order)}
                                >
                                  View Invoice
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline-secondary"
                                  onClick={() => viewOrder(order)}
                                >
                                  View Details
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline-primary"
                                  onClick={() => reorderOrder(order)}
                                >
                                  Reorder
                                </Button>
                                {order.status === "Processing" && (
                                  <Button
                                    size="sm"
                                    variant="outline-danger"
                                    onClick={() => cancelOrder(order)}
                                  >
                                    Cancel Order
                                  </Button>
                                )}
                                {order.status === "Cancelled" && (
                                  <Button
                                    size="sm"
                                    variant="danger"
                                    onClick={() => removeOrder(order)}
                                  >
                                    Delete Order
                                  </Button>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  ) : (
                    <p className="fiama-account-empty-note">
                      No orders found for this account.
                    </p>
                  )}
                </>
              )}
              {active === "downloads" && (
                <>
                  <h3>Downloads</h3>
                  <p className="fiama-account-original-note">
                    Your purchase receipts and downloadable order documents.
                  </p>
                  <Row className="g-3 fiama-account-stats">
                    <Col sm={6}>
                      <div className="fiama-account-stat">
                        <span>Available Receipts</span>
                        <strong>{orders.length}</strong>
                      </div>
                    </Col>
                    <Col sm={6}>
                      <div className="fiama-account-stat">
                        <span>Download Access</span>
                        <strong>{orders.length ? "Ready" : "Waiting"}</strong>
                      </div>
                    </Col>
                  </Row>
                  {orders.length ? (
                    <Table
                      responsive
                      className="fiama-account-table fiama-download-table"
                    >
                      <thead>
                        <tr>
                          <th>Product</th>
                          <th>Date</th>
                          <th>Expire</th>
                          <th>Invoice</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.map((order) => {
                          const productNames = (order.items || [])
                            .map((item) => item.name || item.title)
                            .filter(Boolean)
                            .join(", ");
                          return (
                            <tr key={order.id}>
                              <td>
                                {productNames ||
                                  `Order #${String(order.id).slice(0, 8)}`}
                              </td>
                              <td>{date(order.createdAt)}</td>
                              <td>{"\u2014"}</td>
                              <td>
                                <button
                                  type="button"
                                  className="fiama-original-download-btn"
                                  onClick={() => setSelectedInvoice(order)}
                                >
                                  View Invoice
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </Table>
                  ) : (
                    <div className="fiama-account-empty-note">
                      No purchased products yet. Your order receipts will appear
                      here after your first purchase.
                      <br />
                      <Link to="/shop">Start shopping</Link>
                    </div>
                  )}
                </>
              )}{" "}
              {active === "addresses" && (
                <>
                  <h3>My Addresses</h3>
                  {addressMode ? (
                    <Form onSubmit={saveAddress} className="fiama-account-form">
                      <h4>
                        {addressMode === "billing"
                          ? "Billing Address"
                          : "Shipping Address"}
                      </h4>
                      <Row className="g-3">
                        {Object.keys(blankAddress).map((key) => (
                          <Col md={6} key={key}>
                            <Form.Label>
                              {key
                                .replace(/([A-Z])/g, " $1")
                                .replace(/^./, (s) => s.toUpperCase())}
                            </Form.Label>
                            <Form.Control
                              required={[
                                "firstName",
                                "lastName",
                                "address",
                                "city",
                                "postcode",
                                "phone",
                              ].includes(key)}
                              value={
                                (addressMode === "billing"
                                  ? billing
                                  : shipping)[key] || ""
                              }
                              onChange={(e) => {
                                const setter =
                                  addressMode === "billing"
                                    ? setBilling
                                    : setShipping;
                                setter((old) => ({
                                  ...old,
                                  [key]: e.target.value,
                                }));
                              }}
                            />
                          </Col>
                        ))}
                      </Row>
                      <Button type="submit" className="btn-rose mt-3">
                        Save Address
                      </Button>
                      <Button
                        type="button"
                        variant="light"
                        className="mt-3 ms-2"
                        onClick={() => setAddressMode("")}
                      >
                        Cancel
                      </Button>
                    </Form>
                  ) : (
                    <Row className="g-3">
                      {[
                        ["billing", "Billing Address", billing],
                        ["shipping", "Shipping Address", shipping],
                      ].map(([type, label, address]) => (
                        <Col md={6} key={type}>
                          <div className="fiama-address-card">
                            <h4>{label}</h4>
                            <p>
                              {address.address
                                ? `${address.firstName} ${address.lastName}, ${address.address}, ${address.city}, ${address.state} ${address.postcode}, ${address.country}`
                                : "No address saved yet."}
                            </p>
                            <button
                              type="button"
                              onClick={() => setAddressMode(type)}
                            >
                              Edit {label}
                            </button>
                          </div>
                        </Col>
                      ))}
                    </Row>
                  )}
                </>
              )}
              {active === "details" && (
                <>
                  <h3>Account Details</h3>
                  <Form onSubmit={saveProfile} className="fiama-account-form">
                    <Row className="g-3">
                      {[
                        ["firstName", "First Name"],
                        ["lastName", "Last Name"],
                        ["displayName", "Display Name"],
                        ["email", "Email Address"],
                        ["phone", "Mobile Number"],
                      ].map(([key, label]) => (
                        <Col md={6} key={key}>
                          <Form.Label>{label}</Form.Label>
                          <Form.Control
                            type={key === "email" ? "email" : "text"}
                            required={["firstName", "email"].includes(key)}
                            value={profile[key] ?? ""}
                            onChange={(e) =>
                              setProfile((old) => ({
                                ...old,
                                [key]: e.target.value,
                              }))
                            }
                          />
                        </Col>
                      ))}
                    </Row>
                    <Button type="submit" className="btn-rose mt-4">
                      Save Changes
                    </Button>
                  </Form>
                  <hr className="my-4" />
                  <h4>Change Password</h4>
                  <Form onSubmit={savePassword} className="fiama-account-form">
                    <Row className="g-3">
                      <Col md={4}>
                        <Form.Label>Current Password</Form.Label>
                        <Form.Control
                          type="password"
                          autoComplete="current-password"
                          required
                          value={passwordForm.current}
                          onChange={(e) =>
                            setPasswordForm((old) => ({
                              ...old,
                              current: e.target.value,
                            }))
                          }
                        />
                      </Col>
                      <Col md={4}>
                        <Form.Label>New Password</Form.Label>
                        <Form.Control
                          type="password"
                          autoComplete="new-password"
                          minLength={6}
                          required
                          value={passwordForm.next}
                          onChange={(e) =>
                            setPasswordForm((old) => ({
                              ...old,
                              next: e.target.value,
                            }))
                          }
                        />
                      </Col>
                      <Col md={4}>
                        <Form.Label>Confirm New Password</Form.Label>
                        <Form.Control
                          type="password"
                          autoComplete="new-password"
                          required
                          value={passwordForm.confirm}
                          onChange={(e) =>
                            setPasswordForm((old) => ({
                              ...old,
                              confirm: e.target.value,
                            }))
                          }
                        />
                      </Col>
                    </Row>
                    <Button type="submit" className="btn-rose mt-3">
                      Update Password
                    </Button>
                  </Form>
                  <p className="demo-note mt-3">
                    Demo only: this frontend stores passwords in browser
                    storage. Use a secure backend with hashed passwords for
                    production.
                  </p>
                  <hr className="my-4" />
                  <div className="mt-4">
                    <h4 className="text-danger">Delete Account</h4>
                    <p className="text-muted">
                      Permanently delete your account, personal shopping data,
                      and your order history. This action cannot be undone.
                    </p>
                    <Button
                      type="button"
                      variant="outline-danger"
                      onClick={deleteAccount}
                      className="account-delete-button"
                    >
                      Delete My Account
                    </Button>
                  </div>
                </>
              )}
              {active === "reports" && (
                <>
                  <h3>Purchase Reports</h3>
                  <p className="fiama-account-original-note">
                    Your shopping summary and order history.
                  </p>
                  <Row className="g-3 fiama-account-stats">
                    <Col sm={6}>
                      <div className="fiama-account-stat">
                        <span>Total Orders</span>
                        <strong>{orders.length}</strong>
                      </div>
                    </Col>
                    <Col sm={6}>
                      <div className="fiama-account-stat">
                        <span>Total Spending</span>
                        <strong>{money(totalSpent)}</strong>
                      </div>
                    </Col>
                    <Col sm={6}>
                      <div className="fiama-account-stat">
                        <span>Completed Orders</span>
                        <strong>
                          {
                            orders.filter((order) =>
                              ["completed", "delivered"].includes(
                                String(order.status || "").toLowerCase(),
                              ),
                            ).length
                          }
                        </strong>
                      </div>
                    </Col>
                    <Col sm={6}>
                      <div className="fiama-account-stat">
                        <span>Pending Orders</span>
                        <strong>
                          {
                            orders.filter(
                              (order) =>
                                ![
                                  "completed",
                                  "delivered",
                                  "cancelled",
                                ].includes(
                                  String(order.status || "").toLowerCase(),
                                ),
                            ).length
                          }
                        </strong>
                      </div>
                    </Col>
                  </Row>
                  <h4 className="mt-4">Purchase Summary</h4>
                  {orders.length ? (
                    <Table responsive className="fiama-account-table">
                      <thead>
                        <tr>
                          <th>Order</th>
                          <th>Date</th>
                          <th>Status</th>
                          <th>Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.map((order) => (
                          <tr key={order.id}>
                            <td>#{String(order.id).slice(0, 8)}</td>
                            <td>{date(order.createdAt)}</td>
                            <td>
                              <OrderStatusBadge status={order.status} />
                            </td>
                            <td>{money(order.total || order.totalAmount)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  ) : (
                    <p className="fiama-account-empty-note">
                      Reports will appear here after your first order.
                      <Link to="/shop"> Start shopping</Link>
                    </p>
                  )}
                </>
              )}
            </main>
          </div>
        </Container>
      </section>
      <Modal
        show={Boolean(selectedInvoice)}
        onHide={() => setSelectedInvoice(null)}
        centered
        size="lg"
      >
        <Modal.Header closeButton>
          <Modal.Title>Fiama - Order Invoice</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedInvoice && (
            <div className="p-3 account-invoice-paper">
              <div className="d-flex justify-content-between flex-wrap gap-3 mb-4">
                <div>
                  <h3 className="account-invoice-brand">FIAMA</h3>
                  <p className="mb-0">Order Invoice</p>
                </div>
                <div className="text-end">
                  <strong>Invoice</strong>
                  <p className="mb-0">
                    #{String(selectedInvoice.id).slice(0, 8)}
                  </p>
                </div>
              </div>
              <hr />
              <Row className="mb-3">
                <Col sm={6}>
                  <strong>Customer</strong>
                  <p className="mb-1">
                    {user.displayName ||
                      `${user.firstName || ""} ${user.lastName || ""}`}
                  </p>
                  <p className="mb-1">{user.email}</p>
                  <p className="mb-0">{user.phone || ""}</p>
                </Col>
                <Col sm={6}>
                  <strong>Order Information</strong>
                  <p className="mb-1">
                    Date: {date(selectedInvoice.createdAt)}
                  </p>
                  <p className="mb-1">
                    Status: {selectedInvoice.status || "Processing"}
                  </p>
                  <p className="mb-0">
                    Payment: {selectedInvoice.paymentMethod || "Ã¢â‚¬â€"}
                  </p>
                </Col>
              </Row>
              <Table bordered responsive>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Qty</th>
                    <th>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {(selectedInvoice.items || []).map((item, index) => {
                    const quantity = Number(item.quantity || 1);
                    const price = Number(item.price || item.discountPrice || 0);
                    return (
                      <tr key={item.id || item.productId || index}>
                        <td>{item.name || item.title || "Product"}</td>
                        <td>{money(price)}</td>
                        <td>{quantity}</td>
                        <td>{money(price * quantity)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </Table>
              <div className="text-end">
                <h5>
                  Grand Total:{" "}
                  {money(
                    selectedInvoice.total || selectedInvoice.totalAmount || 0,
                  )}
                </h5>
              </div>
              <hr />
              <p className="text-center text-muted mb-0">
                Thank you for shopping with Fiama!
              </p>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setSelectedInvoice(null)}>
            Close
          </Button>
          <Button
            className="btn-rose"
            disabled={!selectedInvoice}
            onClick={() => selectedInvoice && downloadReceipt(selectedInvoice)}
          >
            Download Receipt
          </Button>
        </Modal.Footer>
      </Modal>
      <Modal
        show={Boolean(selectedOrder)}
        onHide={() => setSelectedOrder(null)}
        centered
        size="lg"
      >
        <Modal.Header closeButton>
          <Modal.Title>
            Order Details
            {selectedOrder && ` #${String(selectedOrder.id).slice(0, 8)}`}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedOrder && (
            <>
              <div className="d-flex flex-wrap justify-content-between gap-2 mb-3">
                <span>
                  <strong>Date:</strong> {date(selectedOrder.createdAt)}
                </span>
                <span>
                  <strong>Status:</strong>{" "}
                  {selectedOrder.status || "Processing"}
                </span>
                {selectedOrder.paymentMethod && (
                  <span>
                    <strong>Payment:</strong> {selectedOrder.paymentMethod}
                  </span>
                )}
              </div>
              {Array.isArray(selectedOrder.items) &&
              selectedOrder.items.length > 0 ? (
                <Table responsive bordered className="mb-3">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Price</th>
                      <th>Qty</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedOrder.items.map((item, index) => {
                      const price = Number(
                        item.price ?? item.discountedPrice ?? 0,
                      );
                      const quantity = Math.max(1, Number(item.quantity) || 1);
                      return (
                        <tr key={`${item.id || "product"}-${index}`}>
                          <td>
                            <div className="d-flex align-items-center gap-2">
                              {(item.thumbnail || item.images?.[0]) && (
                                <img src={item.thumbnail || item.images[0]} alt={item.title || item.name || "Product"} className="account-invoice-product-image" />
                              )}
                              <span>
                                {item.title || item.name || "Product"}
                              </span>
                            </div>
                          </td>
                          <td>{money(price)}</td>
                          <td>{quantity}</td>
                          <td>{money(price * quantity)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </Table>
              ) : (
                <p className="text-muted">
                  Product details are not available for this order.
                </p>
              )}
              <div className="ms-auto account-invoice-summary">
                <div className="d-flex justify-content-between mb-2">
                  <span>Subtotal</span>
                  <strong>{money(selectedOrder.subtotal ?? 0)}</strong>
                </div>
                {Number(selectedOrder.discount || 0) > 0 && (
                  <div className="d-flex justify-content-between mb-2">
                    <span>Discount</span>
                    <strong>-{money(selectedOrder.discount)}</strong>
                  </div>
                )}
                <div className="d-flex justify-content-between mb-2">
                  <span>{SHOP_CONFIG.VAT_LABEL}</span>
                  <strong>{money(selectedOrder.vat ?? 0)}</strong>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Shipping</span>
                  <strong>{money(selectedOrder.shipping ?? 0)}</strong>
                </div>
                <hr />
                <div className="d-flex justify-content-between">
                  <strong>Grand Total</strong>
                  <strong>
                    {money(
                      selectedOrder.total ?? selectedOrder.totalAmount ?? 0,
                    )}
                  </strong>
                </div>
              </div>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setSelectedOrder(null)}>
            Close
          </Button>
          {selectedOrder && (
            <Button
              variant="primary"
              onClick={() => reorderOrder(selectedOrder)}
            >
              Reorder
            </Button>
          )}
        </Modal.Footer>
      </Modal>
    </>
  );
}














