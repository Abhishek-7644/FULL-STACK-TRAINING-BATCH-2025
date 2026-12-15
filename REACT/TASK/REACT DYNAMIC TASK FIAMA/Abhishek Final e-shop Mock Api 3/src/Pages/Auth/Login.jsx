import { STORAGE_KEYS } from "../../config/storageKeys";


import { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import {
  Container,
  Form,
  Button,
  Modal,
  Alert,
  Row,
  Col,
} from "react-bootstrap";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { setUser } from "../../Redux/Features/AuthSlice";
import { toast } from "react-toastify";
import { authService } from "../../services/authService";
import { sessionService } from "../../services/shopDataService";

export default function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const [showForgot, setShowForgot] = useState(false);
  const [forgotStep, setForgotStep] = useState(1);
  const [forgotEmail, setForgotEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showDemoOtp, setShowDemoOtp] = useState(false);

  // LOGIN FUNCTION
  const submit = async (data) => {
    const email = data.email.trim().toLowerCase();
    // ADMIN LOGIN
    const adminEmail = String(
      import.meta.env.VITE_ADMIN_EMAIL || ""
    ).trim().toLowerCase();
    const adminPassword = String(
      import.meta.env.VITE_ADMIN_PASSWORD || ""
    );
    if (
      adminEmail &&
      adminPassword &&
      email === adminEmail &&
      data.password === adminPassword
    ) {
      const adminUser = {
        id: "eshop-demo-admin",
        firstName: "Store",
        lastName: "Admin",
        displayName: "Store Admin",
        email: adminEmail,
        role: "admin",
        demo: true,
      };
      localStorage.removeItem(STORAGE_KEYS.LEGACY_USER);
      dispatch(setUser(adminUser));
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(adminUser));
      toast.success("Admin login successful");
      navigate("/admin/orders", { replace: true });
      return;
    }
    // CUSTOMER LOGIN THROUGH MOCK API
    try {
      const matchedUser = await authService.getUserByEmail(email);
      if (!matchedUser || !(await authService.verifyPassword(matchedUser, data.password))) {
        toast.error(
          "Email or password is incorrect. Please check or register first."
        );
        return;
      }
      const safeUser = { ...matchedUser };
      delete safeUser.passwordHash;
      const session = await sessionService.create(safeUser);
      safeUser.sessionToken = session.token;
      safeUser.sessionId = session.sessionId;
      localStorage.removeItem(STORAGE_KEYS.LEGACY_USER);
      dispatch(setUser(safeUser));
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(safeUser));
      toast.success("Login successful");
      const destination =
        matchedUser.role === "admin"
          ? "/admin/orders"
          : location.state?.from?.pathname || "/account";
      navigate(destination, { replace: true });
    } catch (error) {
      console.error("Login API error:", error);
      toast.error("Unable to connect to the account server. Please try again.");
    }
  };  // OPEN FORGOT PASSWORD
  const openForgotPassword = () => {
    setForgotStep(1);
    setForgotEmail("");
    setOtp("");
    setGeneratedOtp("");
    setNewPassword("");
    setConfirmPassword("");
    setShowDemoOtp(false);
    setShowForgot(true);
  };

  // CLOSE FORGOT PASSWORD
  const closeForgotPassword = () => {
    setShowForgot(false);
    setForgotStep(1);
    setShowDemoOtp(false);
  };

  // GENERATE OTP
  const sendOtp = async (event) => {
    event.preventDefault();
    const email = forgotEmail.trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    try {
      const matchedUser = await authService.getUserByEmail(email);
      if (!matchedUser) {
        toast.error(
          "This email is not registered. Please check your email."
        );
        return;
      }
      const demoOtp = String(
        Math.floor(100000 + Math.random() * 900000)
      );
      setGeneratedOtp(demoOtp);
      setForgotEmail(email);
      setForgotStep(2);
      setShowDemoOtp(true);
      toast.success("Demo OTP generated successfully.");
    } catch (error) {
      console.error("Forgot password lookup error:", error);
      toast.error("Unable to verify your email. Please try again.");
    }
  };  // VERIFY OTP
  const verifyOtp = (event) => {
    event.preventDefault();

    if (otp.trim() === generatedOtp && generatedOtp) {
      setForgotStep(3);
      toast.success("OTP verified successfully.");
    } else {
      toast.error("Invalid OTP. Please try again.");
    }
  };

  // UPDATE PASSWORD
  const updatePassword = async (event) => {
    event.preventDefault();
    if (newPassword.length < 6) {
      toast.error("Password must contain at least 6 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error(
        "New password and confirm password do not match."
      );
      return;
    }
    try {
      const matchedUser = await authService.getUserByEmail(
        forgotEmail.trim().toLowerCase()
      );
      if (!matchedUser) {
        toast.error("Account not found. Please try again.");
        return;
      }
      await authService.updateUser(matchedUser.id, {
        password: newPassword,
      });
      toast.success("Password changed successfully. Please login.");
      closeForgotPassword();
    } catch (error) {
      console.error("Password update API error:", error);
      toast.error("Password could not be updated. Please try again.");
    }
  };
  return (
    <>
      {/* ACCOUNT BREADCRUMB */}
      <div className="fiama-register-breadcrumb">
        <h2>Account</h2>

        <div>
          <Link to="/">Home</Link>
          <span>&gt;</span>
          <span>Login</span>
        </div>
      </div>

      {/* SIGN IN SECTION */}
      <section className="fiama-login-section">
        <Container>

          {/* LOGIN HEADING */}
          <div className="fiama-login-heading">
            <h2>
              Sign In
              <br />
              To Your Account
            </h2>

            <p>
              Lorem ipsum dolor, sit amet consectetur adipisicing elit.
              <br />
              Sit aliquid, Non distinctio vel iste.
            </p>
          </div>

          {/* LOGIN FORM AND REGISTER */}
          <Row className="fiama-login-row">

            {/* LEFT SIDE - LOGIN FORM */}
            <Col md={6}>
              <Form
                className="fiama-login-form"
                onSubmit={handleSubmit(submit)}
                noValidate
              >
                {/* EMAIL */}
                <Form.Control
                  type="email"
                  placeholder="Email*"
                  autoComplete="email"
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

                {/* PASSWORD */}
                <Form.Control
                  type="password"
                  placeholder="Password*"
                  autoComplete="current-password"
                  {...register("password", {
                    required: "Password is required",
                  })}
                />

                <small className="field-error">
                  {errors.password?.message}
                </small>

                {/* SIGN IN BUTTON */}
                <Button
                  type="submit"
                  className="btn-rose"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "PLEASE WAIT..." : "SIGN IN"}
                </Button>

                {/* FORGOT PASSWORD */}
                <div>
                  <button
                    type="button"
                    className="fiama-login-forgot"
                    onClick={openForgotPassword}
                  >
                    FORGOTTEN YOUR PASSWORD?
                  </button>
                </div>
              </Form>
            </Col>

            {/* RIGHT SIDE - CREATE ACCOUNT */}
            <Col md={6}>
              <div className="fiama-login-register">
                <h4>DON'T HAVE AN ACCOUNT?</h4>

                <p>
                  Add items to your wishlist get personalised recommendations
                  <br className="d-none d-lg-block" />
                  check out more quickly track your orders register
                </p>

                <Button as={Link} to="/register">
                  CREATE ACCOUNT
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* FORGOT PASSWORD MODAL */}
      <Modal
        show={showForgot}
        onHide={closeForgotPassword}
        centered
        backdrop="static"
      >
        <Modal.Header closeButton>
          <Modal.Title>
            {forgotStep === 1 && "Forgot Password"}
            {forgotStep === 2 && "Verify OTP"}
            {forgotStep === 3 && "Create New Password"}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>

          {/* STEP 1 - EMAIL */}
          {forgotStep === 1 && (
            <Form onSubmit={sendOtp}>
              <p>
                Enter your registered email address. We will generate a demo
                OTP for password recovery.
              </p>

              <Form.Group className="mb-3">
                <Form.Label>Registered Email Address</Form.Label>

                <Form.Control
                  type="email"
                  placeholder="Enter your registered email"
                  value={forgotEmail}
                  onChange={(event) =>
                    setForgotEmail(event.target.value)
                  }
                  required
                />
              </Form.Group>

              <Button type="submit" className="btn-rose w-100">
                Generate Demo OTP
              </Button>
            </Form>
          )}

          {/* STEP 2 - OTP */}
          {forgotStep === 2 && (
            <Form onSubmit={verifyOtp}>
              <p>
                Demo verification code for <strong>{forgotEmail}</strong>
              </p>

              {showDemoOtp && (
                <Alert variant="info">
                  <div className="mb-1">Your Demo OTP is:</div>

                  <h3 className="mb-0 text-center">
                    {generatedOtp}
                  </h3>

                  <small>
                    Demo only: this code is displayed here, not sent by email.
                  </small>
                </Alert>
              )}

              <Form.Group className="mb-3">
                <Form.Label>Enter 6-Digit OTP</Form.Label>

                <Form.Control
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="Enter OTP"
                  value={otp}
                  onChange={(event) =>
                    setOtp(
                      event.target.value.replace(/\D/g, "").slice(0, 6)
                    )
                  }
                  required
                />
              </Form.Group>

              <Button type="submit" className="btn-rose w-100">
                Verify OTP
              </Button>

              <div className="text-center mt-3">
                <button
                  type="button"
                  className="btn btn-link p-0"
                  onClick={() => {
                    setForgotStep(1);
                    setOtp("");
                    setGeneratedOtp("");
                    setShowDemoOtp(false);
                  }}
                >
                  Change Email
                </button>
              </div>
            </Form>
          )}

          {/* STEP 3 - NEW PASSWORD */}
          {forgotStep === 3 && (
            <Form onSubmit={updatePassword}>
              <Alert variant="success">
                Email verification completed. You can now create a new
                password.
              </Alert>

              <Form.Group className="mb-3">
                <Form.Label>New Password</Form.Label>

                <Form.Control
                  type="password"
                  autoComplete="new-password"
                  placeholder="Enter new password"
                  value={newPassword}
                  onChange={(event) =>
                    setNewPassword(event.target.value)
                  }
                  minLength={6}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Confirm New Password</Form.Label>

                <Form.Control
                  type="password"
                  autoComplete="new-password"
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(event) =>
                    setConfirmPassword(event.target.value)
                  }
                  minLength={6}
                  required
                />
              </Form.Group>

              <Button type="submit" className="btn-rose w-100">
                Change Password
              </Button>
            </Form>
          )}

        </Modal.Body>
      </Modal>
    </>
  );
}




