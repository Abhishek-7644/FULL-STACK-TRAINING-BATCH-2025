// import { useEffect, useState } from 'react';
// import { useForm } from 'react-hook-form';
// import { toast } from 'react-toastify';
// const targetDate = new Date('2022-02-01T00:00:00');
// function getTimeLeft() {
//   const difference = Math.max(0, targetDate.getTime() - Date.now());
//   return {
//     days: Math.floor(difference / (1000 * 60 * 60 * 24)),
//     hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
//     minutes: Math.floor((difference / (1000 * 60)) % 60),
//     seconds: Math.floor((difference / 1000) % 60),
//   };
// }
// export default function ComingSoon() {
//   const [timeLeft, setTimeLeft] = useState(getTimeLeft);
//   const {
//     register,
//     handleSubmit,
//     reset,
//     formState: { errors },
//   } = useForm();
//   useEffect(() => {
//     const timer = setInterval(() => {
//       setTimeLeft(getTimeLeft());
//     }, 1000);
//     return () => clearInterval(timer);
//   }, []);
//   const onSubmit = () => {
//     toast.success('Thank you! We will notify you when we launch.');
//     reset();
//   };
//   const timeUnits = [
//     { label: 'Days', value: timeLeft.days },
//     { label: 'Hours', value: timeLeft.hours },
//     { label: 'Minutes', value: timeLeft.minutes },
//     { label: 'Seconds', value: timeLeft.seconds },
//   ];
//   return (
//     <main className="min-vh-100 d-flex align-items-center justify-content-center bg-dark text-white py-5">
//       <section className="container text-center py-5">
//         <div className="mx-auto" style={{ maxWidth: '850px' }}>
//           <p className="text-uppercase text-warning mb-3">
//             // Flower greetings to you
//           </p>
//           <h1 className="display-3 fw-bold mb-3">
//             We Are Coming Soon
//           </h1>
//           <h2 className="h4 text-warning mb-5">
//             February 01, 2021
//           </h2>
//           <div className="row justify-content-center g-3 mb-5">
//             {timeUnits.map((unit) => (
//               <div className="col-6 col-sm-3" key={unit.label}>
//                 <div className="border border-secondary rounded p-3 p-md-4 h-100">
//                   <div className="display-5 fw-semibold">
//                     {String(unit.value).padStart(2, '0')}
//                   </div>
//                   <div className="small text-uppercase text-white-50">
//                     {unit.label}
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//           <div className="mx-auto" style={{ maxWidth: '600px' }}>
//             <h3 className="h3 mb-4">Notify me when we launch</h3>
//             <form
//               onSubmit={handleSubmit(onSubmit)}
//               noValidate
//               className="row g-2"
//             >
//               <div className="col-sm-8">
//                 <input
//                   type="email"
//                   className={`form-control form-control-lg ${errors.email ? 'is-invalid' : ''}`}
//                   placeholder="Your E-mail..."
//                   aria-label="Your email"
//                   {...register('email', {
//                     required: 'Please enter your email address.',
//                     pattern: {
//                       value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
//                       message: 'Please enter a valid email address.',
//                     },
//                   })}
//                 />
//                 {errors.email && (
//                   <div className="invalid-feedback text-start">
//                     {errors.email.message}
//                   </div>
//                 )}
//               </div>
//               <div className="col-sm-4">
//                 <button type="submit" className="btn btn-warning btn-lg w-100">
//                   SUBMIT
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }
















import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';

const targetDate = new Date('2022-02-01T00:00:00');

function getTimeLeft() {
  const difference = Math.max(0, targetDate.getTime() - Date.now());

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

export default function ComingSoon() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const onSubmit = () => {
    toast.success('Thank you! We will notify you when we launch.');
    reset();
  };

  const timeUnits = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <main className="min-vh-100 d-flex align-items-center justify-content-center bg-dark text-white py-5">
      <section className="container text-center py-5">
        <div className="mx-auto coming-soon-content">
          <p className="text-uppercase text-warning mb-3">
            // Flower greetings to you
          </p>

          <h1 className="display-3 fw-bold mb-3">
            We Are Coming Soon
          </h1>

          <h2 className="h4 text-warning mb-5">
            February 01, 2021
          </h2>

          <div className="row justify-content-center g-3 mb-5">
            {timeUnits.map((unit) => (
              <div className="col-6 col-sm-3" key={unit.label}>
                <div className="border border-secondary rounded p-3 p-md-4 h-100">
                  <div className="display-5 fw-semibold">
                    {String(unit.value).padStart(2, '0')}
                  </div>

                  <div className="small text-uppercase text-white-50">
                    {unit.label}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mx-auto coming-soon-form">
            <h3 className="h3 mb-4">
              Notify me when we launch
            </h3>

            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="row g-2"
            >
              <div className="col-sm-8">
                <input
                  type="email"
                  className={`form-control form-control-lg ${
                    errors.email ? 'is-invalid' : ''
                  }`}
                  placeholder="Your E-mail..."
                  aria-label="Your email"
                  {...register('email', {
                    required: 'Please enter your email address.',
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: 'Please enter a valid email address.',
                    },
                  })}
                />

                {errors.email && (
                  <div className="invalid-feedback text-start">
                    {errors.email.message}
                  </div>
                )}
              </div>

              <div className="col-sm-4">
                <button
                  type="submit"
                  className="btn btn-warning btn-lg w-100"
                >
                  SUBMIT
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
