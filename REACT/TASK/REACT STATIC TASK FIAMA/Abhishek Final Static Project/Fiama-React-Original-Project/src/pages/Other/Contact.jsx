// import { Link } from 'react-router-dom';
// import { useForm } from 'react-hook-form';
// import { toast } from 'react-toastify';
// import { FiMapPin, FiPhone, FiMail, FiClock } from 'react-icons/fi';
// const contactDetails = [
//   {
//     Icon: FiMapPin,
//     title: 'Email Address',
//     lines: ['info@webmail.com', 'jobs@webexample.com'],
//   },
//   {
//     Icon: FiPhone,
//     title: 'Phone Number',
//     lines: ['+1234-567 890', '+09876-543 210'],
//   },
//   {
//     Icon: FiMail,
//     title: 'Email & Web',
//     lines: ['info@webmail.com', 'jobs@webexample.com'],
//   },
//   {
//     Icon: FiClock,
//     title: 'Opening Hours',
//     lines: ['Fri to Wed: 6:00 Am to 8:00 Pm', 'Thursday - Off'],
//   },
// ];
// export default function Contact() {
//   const {
//     register,
//     handleSubmit,
//     reset,
//     formState: { errors },
//   } = useForm();
//   const onSubmit = () => {
//     toast.info('Contact form is ready, but the email service is not connected yet.');
//     reset();
//   };
//   return (
//     <main>
//       <section className="ltn__breadcrumb-area ltn__breadcrumb-area-4">
//         <div className="container">
//           <div className="row">
//             <div className="col-12">
//               <div className="ltn__breadcrumb-inner text-center">
//                 <h1 className="ltn__page-title">Contact Us</h1>
//                 <div className="ltn__breadcrumb-list">
//                   <ul>
//                     <li><Link to="/">Home</Link></li>
//                     <li>Contact Us</li>
//                   </ul>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//       <section className="ltn__contact-address-area mb-5 mb-lg-60">
//         <div className="container">
//           <div className="row">
//             {contactDetails.map((item) => {
//               const Icon = item.Icon;
//               return (
//                 <div className="col-lg-3 col-md-6 col-12 mb-4" key={item.title}>
//                   <div className="ltn__contact-address-item ltn__contact-address-item-4 box-shadow h-100 text-center p-4">
//                     <div className="ltn__contact-address-icon mb-3">
//                       <Icon aria-hidden="true" />
//                     </div>
//                     <h3>{item.title}</h3>
//                     <p className="mb-0">
//                       {item.lines.map((line) => (
//                         <span className="d-block" key={line}>{line}</span>
//                       ))}
//                     </p>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </section>
//       <section className="ltn_google-map-area">
//         <div className="container">
//           <div className="row">
//             <div className="col-12">
//               <div className="google-map">
//                 <iframe
//                   title="Brooklyn Botanic Garden Shop map"
//                   src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d9334.271551495209!2d-73.97198251485975!3d40.668170674982946!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25b0456b5a2e7%3A0x68bdf865dda0b669!2sBrooklyn%20Botanic%20Garden%20Shop!5e0!3m2!1sen!2sbd!4v1590597267201!5m2!1sen!2sbd"
//                   width="100%"
//                   height="100%"
//                   style={{ border: 0, minHeight: '400px' }}
//                   allowFullScreen
//                   loading="lazy"
//                   referrerPolicy="no-referrer-when-downgrade"
//                 />
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//       <section className="ltn__contact-message-area mt-5 mt-lg-100 mb-5 mb-lg-80">
//         <div className="container">
//           <div className="row">
//             <div className="col-12">
//               <div className="ltn__form-box contact-form-box box-shadow white-bg p-4 p-md-5">
//                 <h3 className="text-center mb-5">
//                   Need Our Help! Please Send an Email.
//                 </h3>
//                 <form onSubmit={handleSubmit(onSubmit)} noValidate>
//                   <div className="row">
//                     <div className="col-md-5">
//                       <input
//                         type="text"
//                         placeholder="Name:"
//                         className={`form-control mb-2 ${errors.name ? 'is-invalid' : ''}`}
//                         {...register('name', {
//                           required: 'Name is required.',
//                         })}
//                       />
//                       {errors.name && (
//                         <div className="invalid-feedback d-block mb-2">
//                           {errors.name.message}
//                         </div>
//                       )}
//                       <input
//                         type="email"
//                         placeholder="Email:"
//                         className={`form-control mb-2 ${errors.email ? 'is-invalid' : ''}`}
//                         {...register('email', {
//                           required: 'Email is required.',
//                           pattern: {
//                             value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
//                             message: 'Enter a valid email address.',
//                           },
//                         })}
//                       />
//                       {errors.email && (
//                         <div className="invalid-feedback d-block mb-2">
//                           {errors.email.message}
//                         </div>
//                       )}
//                       <input
//                         type="tel"
//                         placeholder="Phone Number:"
//                         className="form-control mb-2"
//                         {...register('phone')}
//                       />
//                       <input
//                         type="text"
//                         placeholder="Your Title:"
//                         className={`form-control mb-2 ${errors.subject ? 'is-invalid' : ''}`}
//                         {...register('subject', {
//                           required: 'Subject is required.',
//                         })}
//                       />
//                       {errors.subject && (
//                         <div className="invalid-feedback d-block mb-2">
//                           {errors.subject.message}
//                         </div>
//                       )}
//                     </div>
//                     <div className="col-md-7">
//                       <textarea
//                         placeholder="Enter message"
//                         rows="8"
//                         className={`form-control mb-2 ${errors.message ? 'is-invalid' : ''}`}
//                         {...register('message', {
//                           required: 'Message is required.',
//                           minLength: {
//                             value: 10,
//                             message: 'Message must contain at least 10 characters.',
//                           },
//                         })}
//                       />
//                       {errors.message && (
//                         <div className="invalid-feedback d-block mb-2">
//                           {errors.message.message}
//                         </div>
//                       )}
//                     </div>
//                     <div className="col-12">
//                       <div className="btn-wrapper mt-0">
//                         <button
//                           className="btn theme-btn-1 btn-effect-1 text-uppercase"
//                           type="submit"
//                         >
//                           Send Message
//                         </button>
//                       </div>
//                       <p className="form-messege mb-0 mt-3"></p>
//                     </div>
//                   </div>
//                 </form>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }






















import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import {
  FiMapPin,
  FiPhone,
  FiMail,
  FiClock,
} from 'react-icons/fi';

const contactDetails = [
  {
    Icon: FiMapPin,
    title: 'Email Address',
    lines: ['info@webmail.com', 'jobs@webexample.com'],
  },
  {
    Icon: FiPhone,
    title: 'Phone Number',
    lines: ['+1234-567 890', '+09876-543 210'],
  },
  {
    Icon: FiMail,
    title: 'Email & Web',
    lines: ['info@webmail.com', 'jobs@webexample.com'],
  },
  {
    Icon: FiClock,
    title: 'Opening Hours',
    lines: ['Fri to Wed: 6:00 Am to 8:00 Pm', 'Thursday - Off'],
  },
];

export default function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = () => {
    toast.info(
      'Contact form is ready, but the email service is not connected yet.'
    );
    reset();
  };

  return (
    <main>
      <section className="ltn__breadcrumb-area ltn__breadcrumb-area-4">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="ltn__breadcrumb-inner text-center">
                <h1 className="ltn__page-title">Contact Us</h1>

                <div className="ltn__breadcrumb-list">
                  <ul>
                    <li>
                      <Link to="/">Home</Link>
                    </li>
                    <li>Contact Us</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ltn__contact-address-area mb-5 mb-lg-60">
        <div className="container">
          <div className="row">
            {contactDetails.map((item) => {
              const Icon = item.Icon;

              return (
                <div
                  className="col-lg-3 col-md-6 col-12 mb-4"
                  key={item.title}
                >
                  <div className="ltn__contact-address-item ltn__contact-address-item-4 box-shadow h-100 text-center p-4">
                    <div className="ltn__contact-address-icon mb-3">
                      <Icon aria-hidden="true" />
                    </div>

                    <h3>{item.title}</h3>

                    <p className="mb-0">
                      {item.lines.map((line) => (
                        <span className="d-block" key={line}>
                          {line}
                        </span>
                      ))}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="ltn_google-map-area">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="google-map">
                <iframe
                  title="Brooklyn Botanic Garden Shop map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d9334.271551495209!2d-73.97198251485975!3d40.668170674982946!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25b0456b5a2e7%3A0x68bdf865dda0b669!2sBrooklyn%20Botanic%20Garden%20Shop!5e0!3m2!1sen!2sbd!4v1590597267201!5m2!1sen!2sbd"
                  width="100%"
                  height="100%"
                  className="contact-map-frame"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ltn__contact-message-area mt-5 mt-lg-100 mb-5 mb-lg-80">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="ltn__form-box contact-form-box box-shadow white-bg p-4 p-md-5">
                <h3 className="text-center mb-5">
                  Need Our Help! Please Send an Email.
                </h3>

                <form onSubmit={handleSubmit(onSubmit)} noValidate>
                  <div className="row">
                    <div className="col-md-5">
                      <input
                        type="text"
                        placeholder="Name:"
                        className={`form-control mb-2 ${
                          errors.name ? 'is-invalid' : ''
                        }`}
                        {...register('name', {
                          required: 'Name is required.',
                        })}
                      />

                      {errors.name && (
                        <div className="invalid-feedback d-block mb-2">
                          {errors.name.message}
                        </div>
                      )}

                      <input
                        type="email"
                        placeholder="Email:"
                        className={`form-control mb-2 ${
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
                        <div className="invalid-feedback d-block mb-2">
                          {errors.email.message}
                        </div>
                      )}

                      <input
                        type="tel"
                        placeholder="Phone Number:"
                        className="form-control mb-2"
                        {...register('phone')}
                      />

                      <input
                        type="text"
                        placeholder="Your Title:"
                        className={`form-control mb-2 ${
                          errors.subject ? 'is-invalid' : ''
                        }`}
                        {...register('subject', {
                          required: 'Subject is required.',
                        })}
                      />

                      {errors.subject && (
                        <div className="invalid-feedback d-block mb-2">
                          {errors.subject.message}
                        </div>
                      )}
                    </div>

                    <div className="col-md-7">
                      <textarea
                        placeholder="Enter message"
                        rows="8"
                        className={`form-control mb-2 ${
                          errors.message ? 'is-invalid' : ''
                        }`}
                        {...register('message', {
                          required: 'Message is required.',
                          minLength: {
                            value: 10,
                            message:
                              'Message must contain at least 10 characters.',
                          },
                        })}
                      />

                      {errors.message && (
                        <div className="invalid-feedback d-block mb-2">
                          {errors.message.message}
                        </div>
                      )}
                    </div>

                    <div className="col-12">
                      <div className="btn-wrapper mt-0">
                        <button
                          className="btn theme-btn-1 btn-effect-1 text-uppercase"
                          type="submit"
                        >
                          Send Message
                        </button>
                      </div>

                      <p className="form-messege mb-0 mt-3"></p>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
