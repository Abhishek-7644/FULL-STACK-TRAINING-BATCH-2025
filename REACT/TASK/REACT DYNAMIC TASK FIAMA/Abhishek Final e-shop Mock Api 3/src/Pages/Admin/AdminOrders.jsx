import { STORAGE_KEYS } from "../../config/storageKeys";
import OrderStatusBadge from "../../Components/Common/OrderStatusBadge";
import {
  formatCurrency as money,
  formatDate as dateFormat,
} from "../../utils/formatters";
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Container,
  Row,
  Col,
  Card,
  Table,
  Form,
  Button,
  Badge,
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import {
  FaTachometerAlt,
  FaShoppingBag,
  FaUsers,
  FaChartLine,
  FaFileInvoice,
  FaUserCircle,
  FaSignOutAlt,
  FaDownload,
  FaSearch,
  FaBars,
} from "react-icons/fa";
import { adminUpdateOrderStatus, setOrders } from "../../Redux/Features/OrderSlice";
import { logout } from "../../Redux/Features/AuthSlice";
import { toast } from "react-toastify";
import { orderService } from "../../services/orderService";
import { authService } from "../../services/authService";
import Breadcrumb from "../../Components/Common/Breadcrumb";
const statuses = ["Processing", "Paid", "Shipped", "Delivered", "Cancelled"];
const menuItems = [
  { id: "overview", label: "Dashboard Overview", icon: FaTachometerAlt },
  { id: "orders", label: "All Orders", icon: FaShoppingBag },
  { id: "customers", label: "Customers", icon: FaUsers },
  { id: "reports", label: "Sales Reports", icon: FaChartLine },
  { id: "invoices", label: "Invoices & Downloads", icon: FaFileInvoice },
  { id: "profile", label: "Admin Profile", icon: FaUserCircle },
];

export default function AdminOrders() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const orders = useSelector((state) => state.orders.items || []);
  const user = useSelector((state) => state.auth.user);
  const [activeSection, setActiveSection] = useState("overview");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);  useEffect(() => {
    let active = true;
    const fetchAdminOrders = async () => {
      try {
        const allApiOrders = await orderService.getOrders();
        if (active) {
          dispatch(setOrders(allApiOrders));
        }
      } catch (error) {
        console.error("Admin orders API error:", error);
        if (active) {
          toast.error("Orders could not be loaded. Please refresh.");
        }
      }
    };
    fetchAdminOrders();
    return () => {
      active = false;
    };
  }, [dispatch]);
  const [customers, setCustomers] = useState([]);
  useEffect(() => {
    let active = true;
    const fetchCustomers = async () => {
      try {
        const users = await authService.getUsers();
        if (active) {
          setCustomers(
            Array.isArray(users)
              ? users.filter((item) => item.role !== "admin")
              : [],
          );
        }
      } catch (error) {
        console.error("Admin customers API error:", error);
        if (active) {
          toast.error("Customers could not be loaded. Please refresh.");
        }
      }
    };
    fetchCustomers();
    return () => {
      active = false;
    };
  }, []);
  const filteredOrders = useMemo(() => {
    const term = search.trim().toLowerCase();
    return orders.filter((order) => {
      const customer = order.customer || {};
      const name = [customer.firstName, customer.lastName, customer.displayName]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      const email = String(customer.email || order.email || "").toLowerCase();
      const matchesSearch =
        !term ||
        String(order.id || "")
          .toLowerCase()
          .includes(term) ||
        name.includes(term) ||
        email.includes(term);
      const matchesStatus =
        statusFilter === "All" ||
        (order.status || "Processing") === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [orders, search, statusFilter]);
  const totalSales = orders
    .filter((order) => order.status !== "Cancelled")
    .reduce(
      (sum, order) => sum + Number(order.total ?? order.totalAmount ?? 0),
      0,
    );
  const pendingOrders = orders.filter(
    (order) => (order.status || "Processing") === "Processing",
  ).length;
  const deliveredOrders = orders.filter(
    (order) => order.status === "Delivered",
  ).length;
  const updateStatus = async (order, status) => {
    try {
      await orderService.updateOrder(order.id, { status });
      dispatch(adminUpdateOrderStatus({ id: order.id, status }));
      toast.success(`Order status changed to ${status}`);
    } catch (error) {
      console.error("Admin order status API error:", error);
      toast.error("Order status could not be updated. Please try again.");
    }
  };
  const getCustomerName = (order) => {
    const customer = order.customer || {};
    return (
      [customer.firstName, customer.lastName].filter(Boolean).join(" ") ||
      customer.displayName ||
      "Customer"
    );
  };
  const downloadInvoice = (order) => {
    const customer = order.customer || {};
    const lines = [
      "E-SHOP - ORDER INVOICE",
      "================================",
      `Order ID: ${order.id}`,
      `Date: ${dateFormat(order.createdAt)}`,
      `Customer: ${getCustomerName(order)}`,
      `Email: ${customer.email || order.email || "—"}`,
      `Payment: ${order.paymentMethod || "—"}`,
      `Status: ${order.status || "Processing"}`,
      "",
      "PRODUCTS",
      "--------------------------------",
      ...(order.items || []).map(
        (item) =>
          `${item.title || item.name || "Product"} x ${item.quantity || 1} - ${money(Number(item.price || 0) * Number(item.quantity || 1))}`,
      ),
      "",
      `TOTAL: ${money(order.total ?? order.totalAmount)}`,
      "",
      "This is a demo store invoice.",
    ];
    const blob = new Blob([lines.join("\n")], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `invoice-${String(order.id).slice(0, 8)}.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };
  const downloadSalesReport = () => {
    const rows = [
      ["Order ID", "Date", "Customer", "Email", "Status", "Total"],
      ...orders.map((order) => [
        order.id,
        dateFormat(order.createdAt),
        getCustomerName(order),
        order.customer?.email || order.email || "",
        order.status || "Processing",
        Number(order.total ?? order.totalAmount ?? 0).toFixed(2),
      ]),
    ];
    const csv = rows
      .map((row) =>
        row
          .map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`)
          .join(","),
      )
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "eshop-sales-report.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    toast.success("Sales report downloaded");
  };
  const signOut = () => {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    localStorage.removeItem(STORAGE_KEYS.LEGACY_USER);
    dispatch(logout());
    toast.success("Admin logged out successfully");
    navigate("/login", { replace: true });
  };
  const renderOrdersTable = (invoiceMode = false) => (
    <>
      <Row className="g-3 mb-3">
        <Col md={7}>
          <Form.Control
            type="search"
            placeholder="Search order ID, customer or email..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </Col>
        <Col md={5}>
          <Form.Select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="All">All Order Statuses</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </Form.Select>
        </Col>
      </Row>
      <div className="table-responsive">
        <Table bordered hover className="align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th>Order ID</th>
              <th>Date</th>
              <th>Customer</th>
              <th>Email</th>
              <th>Products</th>
              <th>Total</th>
              <th>Status</th>
              {invoiceMode && <th>Invoice</th>}
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map((order) => {
              const customer = order.customer || {};
              const count = (order.items || []).reduce(
                (sum, item) => sum + Math.max(1, Number(item.quantity) || 1),
                0,
              );
              return (
                <tr key={order.id}>
                  <td>#{String(order.id).slice(0, 8)}</td>
                  <td>{dateFormat(order.createdAt)}</td>
                  <td>{getCustomerName(order)}</td>
                  <td>{customer.email || order.email || "—"}</td>
                  <td>{count}</td>
                  <td>{money(order.total ?? order.totalAmount)}</td>
                  <td>
                    {invoiceMode ? (
                      <OrderStatusBadge status={order.status} />
                    ) : (
                      <Form.Select
                        size="sm"
                        value={order.status || "Processing"}
                        onChange={(event) =>
                          updateStatus(order, event.target.value)
                        }
                        className="admin-order-status-select"
                      >
                        {statuses.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </Form.Select>
                    )}
                  </td>
                  {invoiceMode && (
                    <td>
                      <Button
                        size="sm"
                        variant="outline-primary"
                        onClick={() => downloadInvoice(order)}
                      >
                        <FaDownload className="me-1" />
                        Download
                      </Button>
                    </td>
                  )}
                </tr>
              );
            })}
            {filteredOrders.length === 0 && (
              <tr>
                <td colSpan={invoiceMode ? 8 : 7} className="text-center py-4">
                  No matching orders found.
                </td>
              </tr>
            )}
          </tbody>
        </Table>
      </div>
    </>
  );
  const renderContent = () => {
    switch (activeSection) {
      case "orders":
        return (
          <Card body className="admin-panel-card">
            <h4 className="mb-3">All Orders</h4>
            <p className="text-muted">
              View customer orders and update their status.
            </p>
            {renderOrdersTable()}
          </Card>
        );
      case "customers":
        return (
          <Card body className="admin-panel-card">
            <h4 className="mb-3">Registered Customers</h4>
            <p className="text-muted">
              Total registered customers: {customers.length}
            </p>
            <div className="table-responsive">
              <Table bordered hover className="align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Registered Account</th>
                  </tr>
                </thead>
                <tbody>
                  {customers.map((customer, index) => (
                    <tr key={customer.id || customer.email || index}>
                      <td>
                        {customer.displayName ||
                          [customer.firstName, customer.lastName]
                            .filter(Boolean)
                            .join(" ") ||
                          "Customer"}
                      </td>
                      <td>{customer.email || "—"}</td>
                      <td>{customer.phone || "—"}</td>
                      <td>
                        <Badge bg="success">Registered</Badge>
                      </td>
                    </tr>
                  ))}
                  {customers.length === 0 && (
                    <tr>
                      <td colSpan={4} className="text-center py-4">
                        No registered customers found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </Table>
            </div>
          </Card>
        );
      case "reports":
        return (
          <Card body className="admin-panel-card">
            <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-3">
              <div>
                <h4 className="mb-1">Sales Reports</h4>
                <p className="text-muted mb-0">
                  Summary calculated from saved orders.
                </p>
              </div>
              <Button onClick={downloadSalesReport}>
                <FaDownload className="me-2" />
                Export CSV
              </Button>
            </div>
            <Row className="g-3 mb-4">
              <Col md={4}>
                <Card body>
                  <small className="text-muted">Total Sales</small>
                  <h3>{money(totalSales)}</h3>
                </Card>
              </Col>
              <Col md={4}>
                <Card body>
                  <small className="text-muted">Total Orders</small>
                  <h3>{orders.length}</h3>
                </Card>
              </Col>
              <Col md={4}>
                <Card body>
                  <small className="text-muted">Delivered Orders</small>
                  <h3>{deliveredOrders}</h3>
                </Card>
              </Col>
            </Row>
            <h5>Order Summary</h5>
            {renderOrdersTable(true)}
          </Card>
        );
      case "invoices":
        return (
          <Card body className="admin-panel-card">
            <h4 className="mb-2">Invoices & Downloads</h4>
            <p className="text-muted">
              Download a demo text invoice for any saved order.
            </p>
            {renderOrdersTable(true)}
          </Card>
        );
      case "profile":
        return (
          <Card body className="admin-panel-card">
            <h4 className="mb-4">Admin Profile</h4>
            <div className="d-flex align-items-center gap-3 mb-4">
              <FaUserCircle size={55} color="#777" />
              <div>
                <h5 className="mb-1">{user?.displayName || "Store Admin"}</h5>
                <Badge bg="dark">Administrator</Badge>
              </div>
            </div>
            <p>
              <strong>Name:</strong> {user?.displayName || "Store Admin"}
            </p>
            <p>
              <strong>Email:</strong> {user?.email || "—"}
            </p>
            <p>
              <strong>Role:</strong> {user?.role || "admin"}
            </p>
            <p className="text-muted">
              This is a demo admin profile. Account credentials are managed
              through the current demo login configuration.
            </p>
            <Button variant="outline-danger" onClick={signOut}>
              <FaSignOutAlt className="me-2" />
              Admin Logout
            </Button>
          </Card>
        );
      default:
        return (
          <>
            <Row className="g-3 mb-4">
              {[
                {
                  label: "Total Orders",
                  value: orders.length,
                  icon: FaShoppingBag,
                },
                {
                  label: "Customers",
                  value: customers.length,
                  icon: FaUsers,
                },
                {
                  label: "Total Sales",
                  value: money(totalSales),
                  icon: FaChartLine,
                },
                {
                  label: "Pending Orders",
                  value: pendingOrders,
                  icon: FaFileInvoice,
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <Col sm={6} xl={3} key={item.label}>
                    <Card body className="admin-panel-card">
                      <div className="d-flex justify-content-between align-items-center">
                        <div>
                          <p className="text-muted mb-2">{item.label}</p>
                          <h3 className="mb-0">{item.value}</h3>
                        </div>
                        <Icon size={28} color="#c77b91" />
                      </div>
                    </Card>
                  </Col>
                );
              })}
            </Row>
            <Card body className="admin-panel-card">
              <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
                <div>
                  <h4 className="mb-1">Recent Orders</h4>
                  <p className="text-muted mb-0">
                    Latest orders placed by customers.
                  </p>
                </div>
                <Button
                  variant="outline-dark"
                  onClick={() => setActiveSection("orders")}
                >
                  View All Orders
                </Button>
              </div>
              <div className="table-responsive">
                <Table bordered hover className="align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Order ID</th>
                      <th>Customer</th>
                      <th>Date</th>
                      <th>Total</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.slice(0, 5).map((order) => (
                      <tr key={order.id}>
                        <td>#{String(order.id).slice(0, 8)}</td>
                        <td>{getCustomerName(order)}</td>
                        <td>{dateFormat(order.createdAt)}</td>
                        <td>{money(order.total ?? order.totalAmount)}</td>
                        <td>
                          <OrderStatusBadge status={order.status} />
                        </td>
                      </tr>
                    ))}
                    {orders.length === 0 && (
                      <tr>
                        <td colSpan={5} className="text-center py-4">
                          No orders available yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </Table>
              </div>
            </Card>
          </>
        );
    }
  };
  const activeLabel =
    menuItems.find((item) => item.id === activeSection)?.label ||
    "Dashboard Overview";
  return (
    <>
      <Breadcrumb title="Admin Dashboard" />
      <Container fluid="xl" className="section-space">
        <Row className="g-4">
          <Col lg={3} xl={2}>
            <div className="admin-sidebar">
              <div className="px-3 py-3 border-bottom border-secondary mb-2">
                <h5 className="mb-1 text-white">E-Shop Admin</h5>
                <small className="text-white-50">Management Panel</small>
              </div>
              <Button
                className="d-lg-none w-100 mb-3"
                variant="outline-light"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                <FaBars className="me-2" />
                {mobileMenuOpen ? "Close Menu" : "Open Menu"}
              </Button>
              <div className={mobileMenuOpen ? "d-block" : "d-none d-lg-block"}>
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  const active = activeSection === item.id;
                  return (
                    <Button
                      key={item.id}
                      variant={active ? "dark" : "light"}
                      className={`w-100 text-start mb-2 admin-menu-button ${active ? "active" : ""}`}
                      onClick={() => {
                        setActiveSection(item.id);
                        setSearch("");
                        setStatusFilter("All");
                        setMobileMenuOpen(false);
                      }}
                    >
                      <Icon className="me-2" />
                      {item.label}
                    </Button>
                  );
                })}
                <hr className="border-secondary" />
                <Button
                  variant="outline-danger"
                  className="w-100"
                  onClick={signOut}
                >
                  <FaSignOutAlt className="me-2" />
                  Logout
                </Button>
              </div>
            </div>
          </Col>
          <Col lg={9} xl={10}>
            <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">
              <div>
                <h2 className="mb-1">{activeLabel}</h2>
                <p className="text-muted mb-0">
                  Welcome, {user?.displayName || "Store Admin"}
                </p>
              </div>
              <Badge bg="dark" className="p-2">
                ADMIN PANEL
              </Badge>
            </div>
            {renderContent()}
          </Col>
        </Row>
      </Container>
    </>
  );
}





