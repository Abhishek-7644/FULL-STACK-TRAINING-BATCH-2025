import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm, useWatch } from 'react-hook-form';
import { toast } from 'react-toastify';
import {
  FaHome,
  FaFileAlt,
  FaDownload,
  FaMapMarkerAlt,
  FaUser,
  FaSignOutAlt,
} from 'react-icons/fa';
const tabs = [
  { name: 'Dashboard', icon: FaHome },
  { name: 'Orders', icon: FaFileAlt },
  { name: 'Downloads', icon: FaDownload },
  { name: 'Address', icon: FaMapMarkerAlt },
  { name: 'Account Details', icon: FaUser },
];
const orders = [
  { id: 1, date: 'Jun 22, 2019', status: 'Pending', total: '$3000' },
  { id: 2, date: 'Nov 22, 2019', status: 'Approved', total: '$200' },
  { id: 3, date: 'Jan 12, 2020', status: 'On Hold', total: '$990' },
];
const downloads = [
  { name: 'Carsafe - Car Service PSD Template', date: 'Nov 22, 2020' },
  { name: 'Carsafe - Car Service HTML Template', date: 'Nov 10, 2020' },
  { name: 'Carsafe - Car Service WordPress Theme', date: 'Nov 12, 2020' },
];
function getSavedProfile() {
  try {
    return JSON.parse(localStorage.getItem('fiama-account-profile')) || {};
  } catch {
    return {};
  }
}
function AccountDetails() {
  const savedProfile = getSavedProfile();
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      firstName: savedProfile.firstName || '',
      lastName: savedProfile.lastName || '',
      displayName: savedProfile.displayName || 'Ethan',
      email: savedProfile.email || '',
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  });
  const currentPassword = useWatch({ control, name: 'currentPassword' });
  const newPassword = useWatch({ control, name: 'newPassword' });
  const onSubmit = (data) => {
    const profile = {
      firstName: data.firstName,
      lastName: data.lastName,
      displayName: data.displayName,
      email: data.email,
    };
    try {
      localStorage.setItem('fiama-account-profile', JSON.stringify(profile));
      reset({ ...profile, currentPassword: '', newPassword: '', confirmPassword: '' });
      toast.success('Account details saved in this browser.');
      if (data.newPassword) {
        toast.info('Password changes require a connected authentication service.');
      }
    } catch {
      toast.error('Unable to save account details in this browser.');
    }
  };
  return (
    <div className="ltn__form-box">
      <p>
        The following addresses will be used on the checkout page by default.
      </p>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="row mb-4">
          <div className="col-md-6 mb-3">
            <label className="form-label">First name:</label>
            <input
              className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
              {...register('firstName', { required: 'First name is required.' })}
            />
            {errors.firstName && (
              <div className="invalid-feedback">{errors.firstName.message}</div>
            )}
          </div>
          <div className="col-md-6 mb-3">
            <label className="form-label">Last name:</label>
            <input
              className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
              {...register('lastName', { required: 'Last name is required.' })}
            />
            {errors.lastName && (
              <div className="invalid-feedback">{errors.lastName.message}</div>
            )}
          </div>
          <div className="col-md-6 mb-3">
            <label className="form-label">Display Name:</label>
            <input
              className={`form-control ${errors.displayName ? 'is-invalid' : ''}`}
              placeholder="Ethan"
              {...register('displayName', { required: 'Display name is required.' })}
            />
            {errors.displayName && (
              <div className="invalid-feedback">{errors.displayName.message}</div>
            )}
          </div>
          <div className="col-md-6 mb-3">
            <label className="form-label">Display Email:</label>
            <input
              type="email"
              className={`form-control ${errors.email ? 'is-invalid' : ''}`}
              placeholder="example@example.com"
              {...register('email', {
                required: 'Email is required.',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Enter a valid email address.',
                },
              })}
            />
            {errors.email && (
              <div className="invalid-feedback">{errors.email.message}</div>
            )}
          </div>
        </div>
        <fieldset className="border rounded p-3 mb-4">
          <legend className="float-none w-auto px-2">Password change</legend>
          <label className="form-label">
            Current password (leave blank to leave unchanged):
          </label>
          <input
            type="password"
            className="form-control mb-3"
            autoComplete="current-password"
            {...register('currentPassword')}
          />
          <label className="form-label">
            New password (leave blank to leave unchanged):
          </label>
          <input
            type="password"
            className={`form-control mb-3 ${errors.newPassword ? 'is-invalid' : ''}`}
            autoComplete="new-password"
            {...register('newPassword', {
              minLength: {
                value: 6,
                message: 'Password must contain at least 6 characters.',
              },
              validate: (value) =>
                !value || currentPassword || 'Enter your current password first.',
            })}
          />
          {errors.newPassword && (
            <div className="invalid-feedback d-block mb-3">
              {errors.newPassword.message}
            </div>
          )}
          <label className="form-label">Confirm new password:</label>
          <input
            type="password"
            className={`form-control ${errors.confirmPassword ? 'is-invalid' : ''}`}
            autoComplete="new-password"
            {...register('confirmPassword', {
              validate: (value) =>
                !newPassword ||
                value === newPassword ||
                'New password and confirmation do not match.',
            })}
          />
          {errors.confirmPassword && (
            <div className="invalid-feedback">
              {errors.confirmPassword.message}
            </div>
          )}
        </fieldset>
        <button
          type="submit"
          className="btn theme-btn-1 btn-effect-1 text-uppercase"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
}
function AddressTab({ onEdit }) {
  return (
    <div>
      <p>
        The following addresses will be used on the checkout page by default.
      </p>
      <div className="row">
        {['Billing Address', 'Shipping Address'].map((heading) => (
          <div className="col-md-6 col-12 mb-4" key={heading}>
            <h4 className="d-flex align-items-center gap-2">
              {heading}
              <button
                type="button"
                className="btn btn-link p-0 small"
                onClick={onEdit}
              >
                edit
              </button>
            </h4>
            <address>
              <p><strong>Alex Tuntuni</strong></p>
              <p>
                1355 Market St, Suite 900<br />
                San Francisco, CA 94103
              </p>
              <p>Mobile: (123) 456-7890</p>
            </address>
          </div>
        ))}
      </div>
    </div>
  );
}
export default function Account() {
  const [activeTab, setActiveTab] = useState('Dashboard');
  return (
    <main className="fiama-account-page">
      <div className="ltn__breadcrumb-area ltn__breadcrumb-area-4">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="ltn__breadcrumb-inner text-center">
                <h1 className="ltn__page-title">My Account</h1>
                <div className="ltn__breadcrumb-list">
                  <ul>
                    <li><Link to="/">Home</Link></li>
                    <li>My Account</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <section className="liton__wishlist-area pb-5">
        <div className="container">
          <div className="ltn__product-tab-area">
            <div className="row">
              <div className="col-lg-4 mb-4">
                <div className="ltn__tab-menu-list fiama-account-sidebar mb-4">
                  <div className="nav flex-column gap-2 fiama-account-nav">
                    {tabs.map(({ name, icon: Icon }) => (
                      <button
                        type="button"
                        key={name}
                        className={`nav-link fiama-account-nav-link text-start d-flex justify-content-between align-items-center ${
                          activeTab === name ? 'active' : ''
                        }`}
                        onClick={() => setActiveTab(name)}
                      >
                        {name}
                        <Icon />
                      </button>
                    ))}
                    <Link
                      to="/login"
                      className="nav-link fiama-account-nav-link d-flex justify-content-between align-items-center"
                    >
                      Logout
                      <FaSignOutAlt />
                    </Link>
                  </div>
                </div>
              </div>
              <div className="col-lg-8">
                <div className="tab-content fiama-account-content border rounded p-3 p-md-4">
                  {activeTab === 'Dashboard' && (
                    <div className="ltn__myaccount-tab-content-inner">
                      <p>
                        Hello <strong>UserName</strong> (not{' '}
                        <strong>UserName</strong>?{' '}
                        <small><Link to="/login">Log out</Link></small>)
                      </p>
                      <p>
                        From your account dashboard you can view your{' '}
                        <button
                          type="button"
                          className="btn btn-link p-0 align-baseline"
                          onClick={() => setActiveTab('Orders')}
                        >
                          recent orders
                        </button>
                        , manage your{' '}
                        <button
                          type="button"
                          className="btn btn-link p-0 align-baseline"
                          onClick={() => setActiveTab('Address')}
                        >
                          shipping and billing addresses
                        </button>
                        , and{' '}
                        <button
                          type="button"
                          className="btn btn-link p-0 align-baseline"
                          onClick={() => setActiveTab('Account Details')}
                        >
                          edit your password and account details
                        </button>
                        .
                      </p>
                    </div>
                  )}
                  {activeTab === 'Orders' && (
                    <div className="table-responsive">
                      <table className="table table-hover align-middle">
                        <thead>
                          <tr>
                            <th>Order</th>
                            <th>Date</th>
                            <th>Status</th>
                            <th>Total</th>
                            <th>Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {orders.map((order) => (
                            <tr key={order.id}>
                              <td>{order.id}</td>
                              <td>{order.date}</td>
                              <td>{order.status}</td>
                              <td>{order.total}</td>
                              <td><Link to="/cart">View</Link></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                  {activeTab === 'Downloads' && (
                    <div className="table-responsive">
                      <table className="table table-hover align-middle">
                        <thead>
                          <tr>
                            <th>Product</th>
                            <th>Date</th>
                            <th>Expire</th>
                            <th>Download</th>
                          </tr>
                        </thead>
                        <tbody>
                          {downloads.map((item) => (
                            <tr key={item.name}>
                              <td>{item.name}</td>
                              <td>{item.date}</td>
                              <td>Yes</td>
                              <td>
                                <span className="text-muted">Download File</span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                  {activeTab === 'Address' && (
                    <AddressTab onEdit={() => setActiveTab('Account Details')} />
                  )}
                  {activeTab === 'Account Details' && <AccountDetails />}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}


