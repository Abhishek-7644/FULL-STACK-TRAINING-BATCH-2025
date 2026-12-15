import { STORAGE_KEYS } from "../../config/storageKeys";


import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { Container, Form, Button, Row, Col } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { setUser } from "../../Redux/Features/AuthSlice";
import { toast } from "react-toastify";
import { authService } from "../../services/authService";
import { sessionService } from "../../services/shopDataService";
import { hashPassword } from "../../utils/passwordHash";


export default function Register() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const dispatch = useDispatch();
  const navigate = useNavigate();

  // REGISTER FUNCTION
  const submit = async (data) => {
    try {
      const email = data.email.trim().toLowerCase();
      const existingUser = await authService.getUserByEmail(email);
      if (existingUser) {
        toast.error("This email is already registered. Please login.");
        return;
      }
      const user = {
        firstName: data.firstName.trim(),
        lastName: data.lastName.trim(),
        displayName: data.displayName?.trim() ||
          `${data.firstName} ${data.lastName}`.trim(),
        email,
        phone: data.phone,
        billingAddress: {
          firstName: data.firstName,
          lastName: data.lastName,
          address: data.address,
          city: data.city,
          state: data.state,
          postcode: data.postcode,
          country: data.country,
          phone: data.phone,
        },
        shippingAddress: {
          firstName: data.firstName,
          lastName: data.lastName,
          address: data.shippingAddress || data.address,
          city: data.shippingCity || data.city,
          state: data.shippingState || data.state,
          postcode: data.shippingPostcode || data.postcode,
          country: data.shippingCountry || data.country,
          phone: data.phone,
        },
        passwordHash: await hashPassword(data.password),
        role: "user",
        marketingConsent: Boolean(data.marketingConsent),
        termsAccepted: Boolean(data.termsAccepted),
        privacyConsent: Boolean(data.privacyConsent),
        createdAt: new Date().toISOString(),
      };
      const savedUser = await authService.registerUser(user);
      const safeUser = { ...savedUser };
      delete safeUser.passwordHash;
      const session = await sessionService.create(safeUser);
      safeUser.sessionToken = session.token;
      safeUser.sessionId = session.sessionId;
      dispatch(setUser(safeUser));
      localStorage.setItem(
        STORAGE_KEYS.CURRENT_USER,
        JSON.stringify(safeUser)
      );
      toast.success("Account created successfully!");
      navigate("/account");
    } catch (error) {
      console.error("Registration error:", error);
      toast.error(
        error.code === "EMAIL_EXISTS" || error.response?.status === 409
          ? "This email is already registered. Please login."
          : "Account could not be created. Please check API connection."
      );
    }
  };  return (
    <>
      {/* ACCOUNT BREADCRUMB */}
      <div className="fiama-register-breadcrumb">
        <h2>Account</h2>

        <div>
          <Link to="/">Home</Link>
          <span>&gt;</span>
          <span>Register</span>
        </div>
      </div>

      {/* REGISTER PAGE */}
      <section className="fiama-register-section">
        <Container>

          {/* PAGE HEADING */}
          <div className="fiama-register-heading">
            <h2>
              Register
              <br />
              Your Account
            </h2>

            <p>
              Lorem ipsum dolor, sit amet consectetur adipisicing elit.
              <br />
              Sit aliquid, Non distinctio vel iste.
            </p>
          </div>

          {/* REGISTER FORM */}
          <Form
            className="fiama-register-form"
            onSubmit={handleSubmit(submit)}
            noValidate
          >

            {/* PERSONAL INFORMATION */}
            <h5 className="fiama-register-subheading">
              Personal Information
            </h5>

            <Row>
              <Col md={6}>
                <Form.Control
                  type="text"
                  placeholder="First Name*"
                  autoComplete="given-name"
                  {...register("firstName", {
                    required: "First name is required",
                  })}
                />

                <small className="field-error">
                  {errors.firstName?.message}
                </small>
              </Col>

              <Col md={6}>
                <Form.Control
                  type="text"
                  placeholder="Last Name*"
                  autoComplete="family-name"
                  {...register("lastName", {
                    required: "Last name is required",
                  })}
                />

                <small className="field-error">
                  {errors.lastName?.message}
                </small>
              </Col>
            </Row>

            {/* DISPLAY NAME */}
            <Form.Control
              type="text"
              placeholder="Display Name"
              {...register("displayName")}
            />

            {/* EMAIL AND MOBILE */}
            <Row>
              <Col md={6}>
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
              </Col>

              <Col md={6}>
                <Form.Control
                  type="tel"
                  placeholder="Mobile Number*"
                  autoComplete="tel"
                  {...register("phone", {
                    required: "Mobile number is required",
                    minLength: {
                      value: 10,
                      message: "Enter at least 10 digits",
                    },
                  })}
                />

                <small className="field-error">
                  {errors.phone?.message}
                </small>
              </Col>
            </Row>

            {/* BILLING ADDRESS */}
            <h5 className="fiama-register-subheading">
              Billing Address
            </h5>

            {[
              ["address", "Street Address"],
              ["city", "City"],
              ["state", "State"],
              ["postcode", "PIN Code"],
              ["country", "Country"],
            ].map(([name, label]) => (
              <div key={name}>
                <Form.Control
                  type="text"
                  placeholder={`${label}*`}
                  {...register(name, {
                    required: `${label} is required`,
                  })}
                />

                <small className="field-error">
                  {errors[name]?.message}
                </small>
              </div>
            ))}

            {/* SHIPPING ADDRESS */}
            <h5 className="fiama-register-subheading">
              Shipping Address
            </h5>

            <Form.Control
              type="text"
              placeholder="Shipping Street Address"
              {...register("shippingAddress")}
            />

            <Row>
              {[
                ["shippingCity", "Shipping City"],
                ["shippingState", "Shipping State"],
                ["shippingPostcode", "Shipping PIN Code"],
                ["shippingCountry", "Shipping Country"],
              ].map(([name, label]) => (
                <Col md={6} key={name}>
                  <Form.Control
                    type="text"
                    placeholder={label}
                    {...register(name)}
                  />
                </Col>
              ))}
            </Row>

            {/* LOGIN PASSWORD */}
            <h5 className="fiama-register-subheading">
              Login Password
            </h5>

            <Form.Control
              type="password"
              placeholder="Password*"
              autoComplete="new-password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Minimum 6 characters",
                },
              })}
            />

            <small className="field-error">
              {errors.password?.message}
            </small>

            {/* CONFIRM PASSWORD */}
            <Form.Control
              type="password"
              placeholder="Confirm Password*"
              autoComplete="new-password"
              {...register("confirmPassword", {
                required: "Please confirm password",
                validate: (value) =>
                  value === watch("password") ||
                  "Passwords do not match",
              })}
            />

            <small className="field-error">
              {errors.confirmPassword?.message}
            </small>

            {/* OPTIONAL MARKETING CONSENT */}
            <div className="fiama-register-consent">
              <label>
                <input
                  type="checkbox"
                  {...register("marketingConsent")}
                />

                <span>
                  I consent to Herboil processing my personal data in
                  order to send personalized marketing material in
                  accordance with the consent form and the privacy policy.
                </span>
              </label>
            </div>

            {/* REQUIRED TERMS AND CONDITIONS */}
            <div className="fiama-register-consent">
              <label>
                <input
                  type="checkbox"
                  {...register("termsAccepted", {
                    required: "Please accept Terms and Conditions",
                  })}
                />

                <span>
                  I agree to the Terms and Conditions.
                </span>
              </label>

              {errors.termsAccepted && (
                <small className="field-error">
                  {errors.termsAccepted.message}
                </small>
              )}
            </div>

            {/* REQUIRED PRIVACY POLICY */}
            <div className="fiama-register-consent">
              <label>
                <input
                  type="checkbox"
                  {...register("privacyConsent", {
                    required: "Please accept the Privacy Policy",
                  })}
                />

                <span>
                  By clicking "Create Account", I consent to the Privacy Policy.
                </span>
              </label>

              {errors.privacyConsent && (
                <small className="field-error">
                  {errors.privacyConsent.message}
                </small>
              )}
            </div>

            {/* CREATE ACCOUNT BUTTON */}
            <Button
              type="submit"
              className="fiama-register-submit"
            >
              CREATE ACCOUNT
            </Button>

            {/* TERMS AND PRIVACY TEXT */}
            <div className="fiama-register-terms">
              <p>
                By creating an account, you agree to our:
              </p>

              <div>
                <span>TERMS OF CONDITIONS</span>
                <span>|</span>
                <span>PRIVACY POLICY</span>
              </div>
            </div>

            {/* LOGIN LINK */}
            <div className="fiama-register-login">
              <Link to="/login">
                ALREADY HAVE AN ACCOUNT ?
              </Link>
            </div>

            {/* DEMO NOTE */}
            <small className="demo-note">
              Demo only: account records are stored in this browser.
              Do not use a real password. A secure backend is required
              for production authentication.
            </small>

          </Form>
        </Container>
      </section>
    </>
  );
}



