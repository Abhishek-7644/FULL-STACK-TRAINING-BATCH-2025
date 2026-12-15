



import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';

import BrandLogoSection from '../../components/Common/BrandLogoSection.jsx';


export default function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // Static login: no backend/API request
  const onSubmit = () => {
    toast.info('Login service is not connected yet.');
  };

  // Static password recovery
  const handleForgotPassword = () => {
    toast.info('Password recovery service is not connected yet.');
  };

  return (
    <main className="fiama-login-page">

      {/* BREADCRUMB */}
      <div className="ltn__breadcrumb-area ltn__breadcrumb-area-4">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="ltn__breadcrumb-inner text-center">

                <h1 className="ltn__page-title">
                  Account
                </h1>

                <div className="ltn__breadcrumb-list">
                  <ul>
                    <li>
                      <Link to="/">Home</Link>
                    </li>
                    <li>Login</li>
                  </ul>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>

      {/* LOGIN AREA */}
      <section className="ltn__login-area">
        <div className="container">

          {/* LOGIN HEADING */}
          <div className="row">
            <div className="col-12">
              <div className="section-title-area text-center">

                <h1>
                  Sign In
                  <br />
                  To Your Account
                </h1>

                <p>
                  Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                  <br />
                  Sit aliquid, Non distinctio vel iste.
                </p>

              </div>
            </div>
          </div>

          {/* LOGIN AND CREATE ACCOUNT */}
          <div className="row align-items-center">

            {/* LEFT LOGIN FORM */}
            <div className="col-lg-6 mb-4">
              <div className="account-login-inner">

                <form
                  className="ltn__form-box contact-form-box"
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                >

                  {/* EMAIL */}
                  <input
                    type="email"
                    placeholder="Email*"
                    className={`form-control ${
                      errors.email ? 'is-invalid' : ''
                    }`}
                    {...register('email', {
                      required: 'Email is required.',
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: 'Enter a valid email address.',
                      },
                    })}
                  />

                  {errors.email && (
                    <div className="invalid-feedback d-block">
                      {errors.email.message}
                    </div>
                  )}

                  {/* PASSWORD */}
                  <input
                    type="password"
                    placeholder="Password*"
                    autoComplete="current-password"
                    className={`form-control ${
                      errors.password ? 'is-invalid' : ''
                    }`}
                    {...register('password', {
                      required: 'Password is required.',
                      minLength: {
                        value: 6,
                        message:
                          'Password must contain at least 6 characters.',
                      },
                    })}
                  />

                  {errors.password && (
                    <div className="invalid-feedback d-block">
                      {errors.password.message}
                    </div>
                  )}

                  {/* SIGN IN BUTTON */}
                  <div className="btn-wrapper">
                    <button
                      className="theme-btn-1 btn"
                      type="submit"
                    >
                      SIGN IN
                    </button>
                  </div>

                  {/* FORGOTTEN PASSWORD */}
                  <div className="go-to-btn">
                    <button
                      type="button"
                      className="btn btn-link p-0 text-uppercase text-decoration-none"
                      onClick={handleForgotPassword}
                    >
                      <small>
                        FORGOTTEN YOUR PASSWORD?
                      </small>
                    </button>
                  </div>

                </form>
              </div>
            </div>

            {/* RIGHT CREATE ACCOUNT */}
            <div className="col-lg-6 mb-4">
              <div className="account-create text-center">

                <h4>
                  DON'T HAVE AN ACCOUNT?
                </h4>

                <p>
                  Add items to your wishlist get personalised recommendations
                  <br />
                  check out more quickly track your orders register
                </p>

                <div className="btn-wrapper">
                  <Link
                    to="/register"
                    className="theme-btn-1 btn black-btn"
                  >
                    CREATE ACCOUNT
                  </Link>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* BRAND LOGOS */}
      <div className="container fiama-login-brands">
        <BrandLogoSection />
      </div>

    </main>
  );
}
