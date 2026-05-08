// /* eslint-disable no-unused-vars */
// import React, { useState } from 'react';
// import { Plus, Edit, Trash2, Home, RefreshCw, Zap,Video } from 'lucide-react';
// import { NavLink } from 'react-router';

// function Admin() {
//   const [selectedOption, setSelectedOption] = useState(null);

//   const adminOptions = [
//     {
//       id: 'create',
//       title: 'Create Problem',
//       description: 'Add a new coding problem to the platform',
//       icon: Plus,
//       color: 'btn-success',
//       bgColor: 'bg-success/10',
//       route: '/admin/create'
//     },
//     {
//       id: 'update',
//       title: 'Update Problem',
//       description: 'Edit existing problems and their details',
//       icon: Edit,
//       color: 'btn-warning',
//       bgColor: 'bg-warning/10',
//       route: '/admin/update'
//     },
//     {
//       id: 'delete',
//       title: 'Delete Problem',
//       description: 'Remove problems from the platform',
//       icon: Trash2,
//       color: 'btn-error',
//       bgColor: 'bg-error/10',
//       route: '/admin/delete'
//     },
//     {
//       id: 'video',
//       title: 'Video Problem',
//       description: 'Upload And Delete Videos',
//       icon: Video,
//       color: 'btn-success',
//       bgColor: 'bg-success/10',
//       route: '/admin/video'
//     }
//   ];

//   return (
//     <div className="min-h-screen bg-base-200">
//       <div className="container mx-auto px-4 py-8">
//         {/* Header */}
//         <div className="text-center mb-12">
//           <h1 className="text-4xl font-bold text-base-content mb-4">
//             Admin Panel
//           </h1>
//           <p className="text-base-content/70 text-lg">
//             Manage coding problems on your platform
//           </p>
//         </div>

//         {/* Admin Options Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
//           {adminOptions.map((option) => {
//             const IconComponent = option.icon;
//             return (
//               <div
//                 key={option.id}
//                 className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer"
//               >
//                 <div className="card-body items-center text-center p-8">
//                   {/* Icon */}
//                   <div className={`${option.bgColor} p-4 rounded-full mb-4`}>
//                     <IconComponent size={32} className="text-base-content" />
//                   </div>
                  
//                   {/* Title */}
//                   <h2 className="card-title text-xl mb-2">
//                     {option.title}
//                   </h2>
                  
//                   {/* Description */}
//                   <p className="text-base-content/70 mb-6">
//                     {option.description}
//                   </p>
                  
//                   {/* Action Button */}
//                   <div className="card-actions">
//                     <div className="card-actions">
//                     <NavLink 
//                     to={option.route}
//                    className={`btn ${option.color} btn-wide`}
//                    >
//                    {option.title}
//                    </NavLink>
//                    </div>
//                   </div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>

//       </div>
//     </div>
//   );
// }

// export default Admin;


/* eslint-disable no-unused-vars */
import React, { useState, useEffect, useRef } from 'react';
import { Plus, Edit, Trash2, Home, RefreshCw, Zap, Video, Settings, BarChart2, User, ChevronDown } from 'lucide-react';
import { NavLink } from 'react-router';

function Admin() {
  const [selectedOption, setSelectedOption] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeUser, setActiveUser] = useState(null);
  const cardsRef = useRef([]);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Animation effect for cards
  useEffect(() => {
    if (!isLoading && cardsRef.current.length > 0) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('animate-card-in');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );

      cardsRef.current.forEach(card => {
        if (card) observer.observe(card);
      });

      return () => {
        cardsRef.current.forEach(card => {
          if (card) observer.unobserve(card);
        });
      };
    }
  }, [isLoading]);

  const adminOptions = [
    {
      id: 'create',
      title: 'Create Problem',
      description: 'Add a new coding problem to the platform',
      icon: Plus,
      color: 'btn-success',
      bgColor: 'bg-success/10',
      iconColor: 'text-success',
      route: '/admin/create'
    },
    {
      id: 'update',
      title: 'Update Problem',
      description: 'Edit existing problems and their details',
      icon: Edit,
      color: 'btn-warning',
      bgColor: 'bg-warning/10',
      iconColor: 'text-warning',
      route: '/admin/update'
    },
    {
      id: 'delete',
      title: 'Delete Problem',
      description: 'Remove problems from the platform',
      icon: Trash2,
      color: 'btn-error',
      bgColor: 'bg-error/10',
      iconColor: 'text-error',
      route: '/admin/delete'
    },
    {
      id: 'video',
      title: 'Video Management',
      description: 'Upload and manage tutorial videos',
      icon: Video,
      color: 'btn-primary',
      bgColor: 'bg-primary/10',
      iconColor: 'text-primary',
      route: '/admin/video'
    },
    {
      id: 'analytics',
      title: 'Analytics Dashboard',
      description: 'View platform usage statistics',
      icon: BarChart2,
      color: 'btn-info',
      bgColor: 'bg-info/10',
      iconColor: 'text-info',
      route: '/admin/analytics'
    },
    {
      id: 'settings',
      title: 'System Settings',
      description: 'Configure platform preferences',
      icon: Settings,
      color: 'btn-secondary',
      bgColor: 'bg-secondary/10',
      iconColor: 'text-secondary',
      route: '/admin/settings'
    }
  ];

  // Stats data for dashboard
  const stats = [
    { title: 'Total Problems', value: 142, icon: Home, change: '+12%', changeColor: 'text-success' },
    { title: 'Active Users', value: '2.4K', icon: User, change: '+8.2%', changeColor: 'text-success' },
    { title: 'Video Tutorials', value: 87, icon: Video, change: '+5', changeColor: 'text-success' },
    { title: 'Pending Tasks', value: 9, icon: RefreshCw, change: '-3', changeColor: 'text-error' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-base-100 via-base-150 to-base-200">
      {/* Floating background elements */}
      <div className="fixed inset-0 overflow-hidden z-0">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full opacity-10 animate-float"
            style={{
              width: `${Math.random() * 100 + 50}px`,
              height: `${Math.random() * 100 + 50}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              background: `hsl(${Math.random() * 360}, 70%, 60%)`,
              animationDuration: `${Math.random() * 10 + 15}s`,
              animationDelay: `${Math.random() * 5}s`
            }}
          />
        ))}
      </div>

      {/* Loading overlay */}
      {isLoading && (
        <div className="fixed inset-0 bg-base-100 z-50 flex items-center justify-center">
          <div className="flex flex-col items-center">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-primary mb-4"></div>
            <p className="text-lg text-base-content animate-pulse">Loading Admin Dashboard...</p>
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="relative z-10">
        <div className="container mx-auto px-4 py-8">
          {/* Header with animation */}
          <div className="text-center mb-12 transform transition-all duration-700 opacity-0 translate-y-8 animate-fade-slide-in">
            <h1 className="text-4xl md:text-5xl font-bold text-base-content mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
              Admin Panel
            </h1>
            <p className="text-base-content/80 text-lg max-w-2xl mx-auto">
              Manage coding problems, videos, and platform settings with precision and ease
            </p>
          </div>

          {/* Stats cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-base-100/90 backdrop-blur-sm rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-base-300"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-base-content/70">{stat.title}</p>
                    <p className="text-3xl font-bold mt-2">{stat.value}</p>
                    <p className={`mt-1 text-sm ${stat.changeColor}`}>{stat.change}</p>
                  </div>
                  <div className="bg-primary/10 text-primary p-3 rounded-xl">
                    <stat.icon size={24} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Admin Options Grid */}
          <div className="mb-12">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-base-content">Quick Actions</h2>
              <button className="btn btn-ghost animate-pulse">
                <RefreshCw size={20} className="mr-2" />
                Refresh
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {adminOptions.map((option, index) => {
                const IconComponent = option.icon;
                return (
                  <div
                    key={option.id}
                    ref={el => cardsRef.current[index] = el}
                    className="card bg-base-100/90 backdrop-blur-sm shadow-xl border border-base-300 rounded-2xl overflow-hidden transition-all duration-300 transform opacity-0 translate-y-8"
                  >
                    <div className="card-body items-center text-center p-6 relative">
                      {/* Floating decoration */}
                      <div className={`absolute top-0 right-0 w-32 h-32 rounded-full ${option.bgColor} -translate-y-1/2 translate-x-1/2 opacity-20`}></div>

                      {/* Icon */}
                      <div className={`${option.bgColor} p-4 rounded-2xl mb-4 z-10 transition-all duration-300 group-hover:scale-110`}>
                        <IconComponent size={32} className={`${option.iconColor} transition-colors duration-300`} />
                      </div>

                      {/* Title */}
                      <h2 className="card-title text-xl mb-2 z-10">
                        {option.title}
                      </h2>

                      {/* Description */}
                      <p className="text-base-content/80 mb-6 z-10">
                        {option.description}
                      </p>

                      {/* Action Button */}
                      <div className="card-actions z-10">
                        <NavLink
                          to={option.route}
                          className={`btn ${option.color} btn-wide transform transition-all hover:-translate-y-1 hover:scale-105 shadow-lg`}
                        >
                          {option.title}
                        </NavLink>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* User activity panel */}
          <div className="bg-base-100/90 backdrop-blur-sm rounded-2xl shadow-lg p-6 mb-10 border border-base-300 transform transition-all duration-500 opacity-0 translate-y-8 animate-fade-slide-in">
            <h2 className="text-2xl font-bold text-base-content mb-6">Recent Activity</h2>
            <div className="space-y-4">
              {[...Array(4)].map((_, index) => (
                <div
                  key={index}
                  className="flex items-center p-4 border border-base-300 rounded-xl hover:bg-base-200 transition-all duration-300 group"
                >
                  <div className="avatar placeholder mr-4">
                    <div className="bg-neutral text-neutral-content rounded-full w-12">
                      <span className="text-lg">{String.fromCharCode(65 + index)}</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <p className="font-medium text-base-content">
                        <span className="text-primary">Admin User</span> performed an action
                      </p>
                      <span className="text-sm text-base-content/70">2 min ago</span>
                    </div>
                    <p className="text-base-content/80 mt-1">Created a new problem in Algorithms category</p>
                  </div>
                  <button className="btn btn-ghost btn-sm ml-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ChevronDown size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Custom animations */}
      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes float {
          0% { transform: translateY(0) translateX(0) rotate(0deg); }
          50% { transform: translateY(-20px) translateX(10px) rotate(5deg); }
          100% { transform: translateY(0) translateX(0) rotate(0deg); }
        }
        
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes cardIn {
          from { opacity: 0; transform: translateY(20px) rotate(2deg); }
          to { opacity: 1; transform: translateY(0) rotate(0deg); }
        }
        
        .animate-fade-slide-in {
          animation: fadeSlideIn 0.8s cubic-bezier(0.22, 0.61, 0.36, 1) forwards;
          animation-delay: 0.3s;
        }
        
        .animate-float {
          animation: float 12s ease-in-out infinite;
        }
        
        .animate-card-in {
          animation: cardIn 0.6s cubic-bezier(0.22, 0.61, 0.36, 1) forwards;
        }
        
        .card:nth-child(1) { animation-delay: 0.1s; }
        .card:nth-child(2) { animation-delay: 0.2s; }
        .card:nth-child(3) { animation-delay: 0.3s; }
        .card:nth-child(4) { animation-delay: 0.4s; }
        .card:nth-child(5) { animation-delay: 0.5s; }
        .card:nth-child(6) { animation-delay: 0.6s; }
        
        .btn:hover {
          transform: scale(1.05);
          transition: transform 0.2s ease-in-out;
        }
        
        .card:hover {
          transform: translateY(-5px) scale(1.02);
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15);
          transition: all 0.3s ease;
        }
      `}</style>
    </div>
  );
}

export default Admin;