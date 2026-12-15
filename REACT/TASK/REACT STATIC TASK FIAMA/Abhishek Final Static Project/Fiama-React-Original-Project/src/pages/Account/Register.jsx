
import { Link } from 'react-router-dom';
import { useForm, useWatch } from 'react-hook-form';
import { toast } from 'react-toastify';

import BrandLogoSection from '../../components/Common/BrandLogoSection.jsx';

export default function Register() {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm();

  const password = useWatch({
    control,
    name: 'password',
  });

  // Static registration: no backend/API request
  const onSubmit = () => {
    toast.info('Registration service is not connected yet.');
  };

  return (
    <main className="fiama-register-page">

      {/* BREADCRUMB */}
      <section className="ltn__breadcrumb-area ltn__breadcrumb-area-4">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="ltn__breadcrumb-inner text-center">
                <h1 className="ltn__page-title">Account</h1>

                <div className="ltn__breadcrumb-list">
                  <ul>
                    <li>
                      <Link to="/">Home</Link>
                    </li>
                    <li>Register</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REGISTER AREA */}
      <section className="ltn__login-area">
        <div className="container">

          {/* HEADING */}
          <div className="row">
            <div className="col-12">
              <div className="section-title-area text-center">
                <h1>
                  Register
                  <br />
                  Your Account
                </h1>

                <p>
                  Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                  <br />
                  Sit aliquid, Non distinctio vel iste.
                </p>
              </div>
            </div>
          </div>

          {/* REGISTER FORM */}
          <div className="row justify-content-center">
            <div className="col-lg-6 col-md-8 col-12">
              <div className="fiama-register-inner">

                <form
                  className="ltn__form-box contact-form-box"
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                >

                  {/* FIRST NAME */}
                  <input
                    type="text"
                    placeholder="First Name"
                    className={`form-control ${
                      errors.firstname ? 'is-invalid' : ''
                    }`}
                    {...register('firstname', {
                      required: 'First name is required.',
                    })}
                  />

                  {errors.firstname && (
                    <div className="invalid-feedback d-block">
                      {errors.firstname.message}
                    </div>
                  )}

                  {/* LAST NAME */}
                  <input
                    type="text"
                    placeholder="Last Name"
                    className={`form-control ${
                      errors.lastname ? 'is-invalid' : ''
                    }`}
                    {...register('lastname', {
                      required: 'Last name is required.',
                    })}
                  />

                  {errors.lastname && (
                    <div className="invalid-feedback d-block">
                      {errors.lastname.message}
                    </div>
                  )}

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
                    autoComplete="new-password"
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

                  {/* CONFIRM PASSWORD */}
                  <input
                    type="password"
                    placeholder="Confirm Password*"
                    autoComplete="new-password"
                    className={`form-control ${
                      errors.confirmpassword ? 'is-invalid' : ''
                    }`}
                    {...register('confirmpassword', {
                      required: 'Please confirm your password.',
                      validate: (value) =>
                        value === password || 'Passwords do not match.',
                    })}
                  />

                  {errors.confirmpassword && (
                    <div className="invalid-feedback d-block">
                      {errors.confirmpassword.message}
                    </div>
                  )}

                  {/* MARKETING CONSENT */}
                  <label className="fiama-register-checkbox">
                    <input
                      type="checkbox"
                      value="yes"
                      {...register('marketingConsent')}
                    />

                    <span>
                      I consent to Herboil processing my personal data in order
                      to send personalized marketing material in accordance
                      with the consent form and the privacy policy.
                    </span>
                  </label>

                  {/* PRIVACY CONSENT */}
                  <label className="fiama-register-checkbox">
                    <input
                      type="checkbox"
                      value="yes"
                      {...register('privacyConsent', {
                        required: 'You must accept the privacy policy.',
                      })}
                    />

                    <span>
                      By clicking "create account", I consent to the privacy
                      policy.
                    </span>
                  </label>

                  {errors.privacyConsent && (
                    <div className="text-danger small mb-3">
                      {errors.privacyConsent.message}
                    </div>
                  )}

                  {/* CREATE ACCOUNT BUTTON */}
                  <div className="fiama-register-button">
                    <button
                      type="submit"
                      className="theme-btn-1 btn"
                    >
                      CREATE ACCOUNT
                    </button>
                  </div>

                </form>

                {/* TERMS AND CONDITIONS */}
                <div className="fiama-register-agreement text-center">
                  <p>By creating an account, you agree to our:</p>

                  <p>
                    <a href="#terms">
                      TERMS OF CONDITIONS&nbsp; | &nbsp;PRIVACY POLICY
                    </a>
                  </p>

                  <div className="go-to-btn">
                    <Link to="/login">
                      ALREADY HAVE AN ACCOUNT ?
                    </Link>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </section>

      {/* BRAND LOGOS */}
      <div className="container fiama-register-brands">
        <BrandLogoSection />
      </div>

    </main>
  );
}
