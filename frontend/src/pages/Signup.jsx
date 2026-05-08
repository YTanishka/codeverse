// import { useState, useEffect } from 'react';
// import { useForm } from 'react-hook-form';
// import { zodResolver } from '@hookform/resolvers/zod';
// import { z } from 'zod';
// import { useDispatch, useSelector } from 'react-redux';
// import { useNavigate, NavLink } from 'react-router';
// import { registerUser } from '../authSlice';

// const signupSchema = z.object({
//   firstName: z.string().min(3, "Minimum character should be 3"),
//   emailId: z.string().email("Invalid Email"),
//   password: z.string().min(8, "Password is too weak")
// });

// function Signup() {
//   const [showPassword, setShowPassword] = useState(false);
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const { isAuthenticated, loading } = useSelector((state) => state.auth); // Removed error as it wasn't used

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm({ resolver: zodResolver(signupSchema) });

//   useEffect(() => {
//     if (isAuthenticated) {
//       navigate('/');
//     }
//   }, [isAuthenticated, navigate]);

//   const onSubmit = (data) => {
//     dispatch(registerUser(data));
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center p-4 bg-base-200"> {/* Added a light bg for contrast */}
//       <div className="card w-96 bg-base-100 shadow-xl">
//         <div className="card-body">
//           <h2 className="card-title justify-center text-3xl mb-6">Leetcode</h2> {/* Added mb-6 for spacing */}
//           <form onSubmit={handleSubmit(onSubmit)}>
//             {/* First Name Field */}
//             <div className="form-control">
//               <label className="label">
//                 <span className="label-text">First Name</span>
//               </label>
//               <input
//                 type="text"
//                 placeholder="John"
//                 className={`input input-bordered w-full ${errors.firstName ? 'input-error' : ''}`}
//                 {...register('firstName')}
//               />
//               {errors.firstName && (
//                 <span className="text-error text-sm mt-1">{errors.firstName.message}</span>
//               )}
//             </div>

//             {/* Email Field */}
//             <div className="form-control mt-4">
//               <label className="label">
//                 <span className="label-text">Email</span>
//               </label>
//               <input
//                 type="email"
//                 placeholder="john@example.com"
//                 className={`input input-bordered w-full ${errors.emailId ? 'input-error' : ''}`} // Ensure w-full for consistency
//                 {...register('emailId')}
//               />
//               {errors.emailId && (
//                 <span className="text-error text-sm mt-1">{errors.emailId.message}</span>
//               )}
//             </div>

//             {/* Password Field with Toggle */}
//             <div className="form-control mt-4">
//               <label className="label">
//                 <span className="label-text">Password</span>
//               </label>
//               <div className="relative">
//                 <input
//                   type={showPassword ? "text" : "password"}
//                   placeholder="••••••••"
//                   // Added pr-10 (padding-right) to make space for the button
//                   className={`input input-bordered w-full pr-10 ${errors.password ? 'input-error' : ''}`}
//                   {...register('password')}
//                 />
//                 <button
//                   type="button"
//                   className="absolute top-1/2 right-3 transform -translate-y-1/2 text-gray-500 hover:text-gray-700" // Added transform for better centering, styling
//                   onClick={() => setShowPassword(!showPassword)}
//                   aria-label={showPassword ? "Hide password" : "Show password"} // Accessibility
//                 >
//                   {showPassword ? (
//                     <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
//                     </svg>
//                   ) : (
//                     <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
//                     </svg>
//                   )}
//                 </button>
//               </div>
//               {errors.password && (
//                 <span className="text-error text-sm mt-1">{errors.password.message}</span>
//               )}
//             </div>

//             {/* Submit Button */}
//             <div className="form-control mt-8 flex justify-center">
//               <button
//                 type="submit"
//                 className={`btn btn-primary ${loading ? 'loading' : ''}`}
//                 disabled={loading}
//               >
//                 {loading ? 'Signing Up...' : 'Sign Up'}
//               </button>
//             </div>
//           </form>

//           {/* Login Redirect */}
//           <div className="text-center mt-6"> {/* Increased mt for spacing */}
//             <span className="text-sm">
//               Already have an account?{' '}
//               <NavLink to="/login" className="link link-primary">
//                 Login
//               </NavLink>
//             </span>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Signup;



import { useState, useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, NavLink } from 'react-router';
import { registerUser } from '../authSlice';
import { motion, AnimatePresence } from 'framer-motion';
import Spline from '@splinetool/react-spline';

const signupSchema = z.object({
  firstName: z.string().min(3, "Minimum character should be 3"),
  emailId: z.string().email("Invalid Email"),
  password: z.string().min(8, "Password is too weak")
});

// Floating particle component
const FloatingParticle = ({ index }) => {
  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        background: `radial-gradient(circle, ${index % 3 === 0 ? '#a855f7' : index % 3 === 1 ? '#ec4899' : '#6366f1'}, transparent)`,
        width: `${Math.random() * 20 + 5}px`,
        height: `${Math.random() * 20 + 5}px`,
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
      }}
      animate={{
        y: [0, Math.random() * 100 - 50],
        x: [0, Math.random() * 100 - 50],
        scale: [1, 1.3, 1],
      }}
      transition={{
        duration: Math.random() * 10 + 10,
        repeat: Infinity,
        repeatType: "reverse",
        ease: "easeInOut",
        delay: Math.random() * 5
      }}
    />
  );
};

// Floating shapes for background
const FloatingShape = ({ index }) => {
  const shapes = ['circle', 'triangle', 'square'];
  const shape = shapes[index % 3];
  const size = Math.random() * 80 + 20;

  return (
    <motion.div
      className="absolute opacity-10"
      style={{
        background: index % 3 === 0 ? '#a855f7' : index % 3 === 1 ? '#ec4899' : '#6366f1',
        width: `${size}px`,
        height: `${size}px`,
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        borderRadius: shape === 'circle' ? '50%' : shape === 'triangle' ? '0' : '8px',
        clipPath: shape === 'triangle' ? 'polygon(50% 0%, 0% 100%, 100% 100%)' : 'none'
      }}
      animate={{
        y: [0, Math.random() * 300 - 150],
        x: [0, Math.random() * 300 - 150],
        rotate: [0, 360],
      }}
      transition={{
        duration: Math.random() * 20 + 20,
        repeat: Infinity,
        repeatType: "reverse",
        ease: "easeInOut",
        delay: Math.random() * 10
      }}
    />
  );
};

function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('signup');
  const [robotHeight, setRobotHeight] = useState(500);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, loading } = useSelector((state) => state.auth);

  // Refs for form and robot containers
  const formRef = useRef(null);
  const robotRef = useRef(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(signupSchema) });

  // Effect to sync robot height with form height
  useEffect(() => {
    if (!formRef.current) return;

    const resizeObserver = new ResizeObserver(entries => {
      for (let entry of entries) {
        const height = entry.contentRect.height;
        setRobotHeight(height);
      }
    });

    resizeObserver.observe(formRef.current);

    return () => {
      if (formRef.current) {
        resizeObserver.unobserve(formRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      // Simulate API call with animation
      await new Promise(resolve => setTimeout(resolve, 1500));
      await dispatch(registerUser(data)).unwrap();
    } catch (error) {
      console.error("Registration failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20,
        mass: 0.5
      }
    },
    exit: { y: 30, opacity: 0 }
  };

  // Floating particles background
  const particles = Array.from({ length: 40 }, (_, i) => (
    <FloatingParticle key={`particle-${i}`} index={i} />
  ));

  // Floating shapes background
  const shapes = Array.from({ length: 10 }, (_, i) => (
    <FloatingShape key={`shape-${i}`} index={i} />
  ));

  return (
    <div className="min-h-screen flex flex-col lg:flex-row items-center justify-between p-4 md:p-8 lg:p-12 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 overflow-hidden relative">
      {/* Animated background elements */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {particles}
        {shapes}

        {/* Glowing elements */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500 rounded-full filter blur-[120px] opacity-30 animate-pulse-slow"></div>
        <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-pink-500 rounded-full filter blur-[140px] opacity-30 animate-pulse-slower"></div>

        {/* Floating lines */}
        <motion.div
          className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent"
          animate={{ y: [0, window.innerHeight] }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        <motion.div
          className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-pink-500 to-transparent"
          animate={{ y: [0, window.innerHeight] }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "linear",
            delay: 2
          }}
        />
        <motion.div
          className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent"
          animate={{ y: [0, window.innerHeight] }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear",
            delay: 4
          }}
        />
      </div>

      {/* 3D Robot on Left */}
      <div className="w-full lg:w-1/2 flex items-center justify-center order-2 lg:order-1 z-10 mt-8 lg:mt-0">
        <motion.div
          className="w-full max-w-2xl"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          style={{ height: robotHeight }}
          ref={robotRef}
        >
          <Spline
            scene="https://prod.spline.design/tH7KNmAg5S4xp0zJ/scene.splinecode"
            className="w-full h-full"
          />
        </motion.div>
      </div>

      {/* Form on Right */}
      <div className="w-full lg:w-1/2 flex items-center justify-center order-1 lg:order-2 z-10">
        <motion.div
          className="card w-full max-w-md bg-base-100/90 backdrop-blur-xl shadow-2xl z-10 border border-white/20 rounded-2xl overflow-hidden"
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 30px rgba(192, 132, 252, 0.3)"
          }}
          transition={{
            duration: 0.8,
            ease: [0.175, 0.885, 0.32, 1.275],
            delay: 0.2
          }}
          whileHover={{
            scale: 1.01,
            boxShadow: "0 35px 60px -15px rgba(0, 0, 0, 0.6), 0 0 40px rgba(192, 132, 252, 0.4)"
          }}
          ref={formRef}
        >
          <motion.div
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-purple-500 to-pink-500"
            animate={{ width: ["0%", "100%"] }}
            transition={{ duration: 1, ease: "easeInOut" }}
          />

          <div className="card-body p-8">
            {/* Animated logo */}
            <motion.div
              className="flex justify-center mb-8"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                delay: 0.4,
                type: "spring",
                stiffness: 300,
                damping: 15
              }}
            >
              <div className="relative">
                <motion.div
                  className="absolute -inset-2 bg-gradient-to-r from-purple-600 to-pink-500 rounded-lg blur-lg opacity-75"
                  animate={{ opacity: [0.4, 0.7, 0.4] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-300 relative z-10">
                  Leetcode
                </h1>
              </div>
            </motion.div>

            {/* Tabs */}
            <div className="flex justify-center mb-8">
              <div className="tabs tabs-boxed bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl p-1">
                <motion.button
                  className={`tab tab-lg ${activeTab === 'signup' ? 'tab-active' : ''} px-6`}
                  onClick={() => setActiveTab('signup')}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Sign Up
                </motion.button>
              </div>
            </div>

            {/* Form with staggered animations */}
            <AnimatePresence mode="wait">
              {activeTab === 'signup' && (
                <motion.form
                  key="signup-form"
                  onSubmit={handleSubmit(onSubmit)}
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                  {/* First Name Field */}
                  <motion.div
                    className="form-control"
                    variants={itemVariants}
                  >
                    <label className="label">
                      <span className="label-text text-white/80 flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        First Name
                      </span>
                    </label>
                    <motion.input
                      type="text"
                      placeholder="John"
                      className={`input input-bordered w-full bg-white/10 backdrop-blur-lg ${errors.firstName
                        ? 'input-error border-2'
                        : 'border-white/30 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50'
                        }`}
                      whileFocus={{
                        scale: 1.01,
                        boxShadow: "0 0 0 3px rgba(192, 132, 252, 0.5)",
                        backgroundColor: "rgba(255, 255, 255, 0.15)"
                      }}
                      {...register('firstName')}
                    />
                    <AnimatePresence>
                      {errors.firstName && (
                        <motion.span
                          className="text-error text-sm mt-1 flex items-center"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {errors.firstName.message}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.div>

                  {/* Email Field */}
                  <motion.div
                    className="form-control mt-6"
                    variants={itemVariants}
                  >
                    <label className="label">
                      <span className="label-text text-white/80 flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        Email
                      </span>
                    </label>
                    <motion.input
                      type="email"
                      placeholder="john@example.com"
                      className={`input input-bordered w-full bg-white/10 backdrop-blur-lg ${errors.emailId
                        ? 'input-error border-2'
                        : 'border-white/30 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50'
                        }`}
                      whileFocus={{
                        scale: 1.01,
                        boxShadow: "0 0 0 3px rgba(192, 132, 252, 0.5)",
                        backgroundColor: "rgba(255, 255, 255, 0.15)"
                      }}
                      {...register('emailId')}
                    />
                    <AnimatePresence>
                      {errors.emailId && (
                        <motion.span
                          className="text-error text-sm mt-1 flex items-center"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {errors.emailId.message}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.div>

                  {/* Password Field with Toggle */}
                  <motion.div
                    className="form-control mt-6"
                    variants={itemVariants}
                  >
                    <label className="label">
                      <span className="label-text text-white/80 flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                        Password
                      </span>
                    </label>
                    <motion.div
                      className="relative"
                      whileHover={{ scale: 1.005 }}
                    >
                      <input
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••"
                        className={`input input-bordered w-full pr-10 bg-white/10 backdrop-blur-lg ${errors.password
                          ? 'input-error border-2'
                          : 'border-white/30 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50'
                          }`}
                        {...register('password')}
                      />
                      <motion.button
                        type="button"
                        className="absolute top-1/2 right-3 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        whileTap={{ scale: 0.9 }}
                      >
                        {showPassword ? (
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                          </svg>
                        ) : (
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        )}
                      </motion.button>
                    </motion.div>
                    <AnimatePresence>
                      {errors.password && (
                        <motion.span
                          className="text-error text-sm mt-1 flex items-center"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {errors.password.message}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.div>

                  {/* Submit Button */}
                  <motion.div
                    className="form-control mt-8 flex justify-center"
                    variants={itemVariants}
                  >
                    <motion.button
                      type="submit"
                      className={`btn w-full bg-gradient-to-r from-purple-600 to-pink-500 border-none text-white text-lg font-medium h-14 ${isLoading ? 'loading' : ''
                        }`}
                      disabled={isLoading || loading}
                      whileHover={{
                        scale: 1.02,
                        background: "linear-gradient(to right, #9d4edd, #e76f51)",
                        boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.5), 0 0 20px rgba(192, 132, 252, 0.5)"
                      }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {isLoading ? (
                        <motion.span
                          animate={{ opacity: [0.5, 1, 0.5] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        >
                          Creating Account...
                        </motion.span>
                      ) : (
                        <span className="flex items-center">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                          </svg>
                          Sign Up
                        </span>
                      )}
                    </motion.button>
                  </motion.div>
                </motion.form>
              )}
            </AnimatePresence>
            {/* Login Redirect */}
            <motion.div
              className="text-center mt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              <span className="text-sm text-white/70">
                Already have an account?{' '}
                <NavLink
                  to="/login"
                  className="link link-primary font-medium text-purple-300 hover:text-white transition-colors"
                >
                  Login
                </NavLink>
              </span>
            </motion.div>
          </div>

          {/* Floating footer */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 py-3 text-center text-xs text-white/50 bg-black/10 backdrop-blur-sm"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            By signing up, you agree to our Terms and Privacy Policy
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

export default Signup;