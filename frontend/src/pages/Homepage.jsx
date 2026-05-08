
// import { useEffect, useState } from 'react';
// import { NavLink } from 'react-router'; // Or use 'react-router-dom'
// import { useDispatch, useSelector } from 'react-redux';
// import axiosClient from '../utils/axiosClient';
// import { logoutUser } from '../authSlice';

// function Homepage() {
//   const dispatch = useDispatch();
//   const { user } = useSelector((state) => state.auth);
//   const [problems, setProblems] = useState([]);
//   const [solvedProblems, setSolvedProblems] = useState([]);
//   const [filters, setFilters] = useState({
//     difficulty: 'all',
//     tag: 'all',
//     status: 'all',
//   });

//   useEffect(() => {
//     const fetchProblems = async () => {
//       try {
//         const { data } = await axiosClient.get('/problem/getAllProblem');
//         setProblems(data);
//       } catch (error) {
//         console.error('Error fetching problems:', error);
//       }
//     };

//     const fetchSolvedProblems = async () => {
//       try {
//         const { data } = await axiosClient.get('/problem/problemSolvedByUser');
//         console.log("✅ Solved Problems Response:", data);
//         // If backend returns { solvedProblems: [...] }
//         setSolvedProblems(Array.isArray(data) ? data : data?.solvedProblems || []);
//       } catch (error) {
//         console.error('Error fetching solved problems:', error);
//         setSolvedProblems([]);
//       }
//     };

//     fetchProblems();
//     if (user) fetchSolvedProblems();
//   }, [user]);

//   const handleLogout = () => {
//     dispatch(logoutUser());
//     setSolvedProblems([]);
//   };

//   const filteredProblems = problems.filter(problem => {
//     const difficultyMatch = filters.difficulty === 'all' || problem.difficulty === filters.difficulty;
//     const tagMatch = filters.tag === 'all' || problem.tags === filters.tag;
//     const statusMatch = filters.status === 'all' ||
//       (filters.status === 'solved' &&
//         Array.isArray(solvedProblems) &&
//         solvedProblems.some(sp => sp._id?.toString() === problem._id?.toString()));
//     return difficultyMatch && tagMatch && statusMatch;
//   });

//   return (
//     <div className="min-h-screen bg-base-200">
//       {/* Navbar */}
//       <nav className="navbar bg-base-100 shadow-lg px-4">
//         <div className="flex-1">
//           <NavLink to="/" className="btn btn-ghost text-xl">LeetCode</NavLink>
//         </div>
//         <div className="flex-none gap-4">
//           <div className="dropdown dropdown-end">
//             <div tabIndex={0} className="btn btn-ghost">{user?.firstName}</div>
//             <ul className="mt-3 p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-52">
//               <li><button onClick={handleLogout}>Logout</button></li>
//               {user?.role === 'admin' && <li><NavLink to="/admin">Admin</NavLink></li>}
//             </ul>
//           </div>
//         </div>
//       </nav>

//       {/* Main Content */}
//       <div className="container mx-auto p-4">
//         {/* Filters */}
//         <div className="flex flex-wrap gap-4 mb-6">
//           <select
//             className="select select-bordered"
//             value={filters.status}
//             onChange={(e) => setFilters({ ...filters, status: e.target.value })}
//           >
//             <option value="all">All Problems</option>
//             <option value="solved">Solved Problems</option>
//           </select>

//           <select
//             className="select select-bordered"
//             value={filters.difficulty}
//             onChange={(e) => setFilters({ ...filters, difficulty: e.target.value })}
//           >
//             <option value="all">All Difficulties</option>
//             <option value="easy">Easy</option>
//             <option value="medium">Medium</option>
//             <option value="hard">Hard</option>
//           </select>

//           <select
//             className="select select-bordered"
//             value={filters.tag}
//             onChange={(e) => setFilters({ ...filters, tag: e.target.value })}
//           >
//             <option value="all">All Tags</option>
//             <option value="array">Array</option>
//             <option value="linkedList">Linked List</option>
//             <option value="graph">Graph</option>
//             <option value="dp">DP</option>
//           </select>
//         </div>

//         {/* Problem List */}
//         <div className="grid gap-4">
//           {filteredProblems.map(problem => (
//             <div key={problem._id} className="card bg-base-100 shadow-xl">
//               <div className="card-body">
//                 <div className="flex items-center justify-between">
//                   <h2 className="card-title">
//                     <NavLink to={`/problem/${problem._id}`} className="hover:text-primary">
//                       {problem.title}
//                     </NavLink>
//                   </h2>

//                   {Array.isArray(solvedProblems) &&
//                     solvedProblems.some(sp => sp._id?.toString() === problem._id?.toString()) && (
//                       <div className="badge badge-success gap-2">
//                         <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
//                           <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
//                         </svg>
//                         Solved
//                       </div>
//                   )}
//                 </div>

//                 <div className="flex gap-2">
//                   <div className={`badge ${getDifficultyBadgeColor(problem.difficulty)}`}>
//                     {problem.difficulty}
//                   </div>
//                   <div className="badge badge-info">
//                     {problem.tags}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// const getDifficultyBadgeColor = (difficulty) => {
//   switch (difficulty?.toLowerCase()) {
//     case 'easy': return 'badge-success';
//     case 'medium': return 'badge-warning';
//     case 'hard': return 'badge-error';
//     default: return 'badge-neutral';
//   }
// };

// export default Homepage;

// import { useEffect, useState } from 'react';
// import { NavLink } from 'react-router'; // Or 'react-router-dom'
// import { useDispatch, useSelector } from 'react-redux';
// import axiosClient from '../utils/axiosClient';
// import { logoutUser } from '../authSlice';

// function Homepage() {
//   const dispatch = useDispatch();
//   const { user } = useSelector((state) => state.auth);
//   const [problems, setProblems] = useState([]);
//   const [solvedProblems, setSolvedProblems] = useState([]);
//   const [filters, setFilters] = useState({
//     difficulty: 'all',
//     tag: 'all',
//     status: 'all',
//   });

//   useEffect(() => {
//     const fetchProblems = async () => {
//       try {
//         const { data } = await axiosClient.get('/problem/getAllProblem');
//         setProblems(data);
//       } catch (error) {
//         console.error('Error fetching problems:', error);
//       }
//     };

//     const fetchSolvedProblems = async () => {
//       try {
//         const { data } = await axiosClient.get('/problem/problemSolvedByUser');
//         console.log("✅ Solved Problems Response:", data);
//         // ✅ Fix: Access the correct array
//         setSolvedProblems(Array.isArray(data.problems) ? data.problems : []);
//       } catch (error) {
//         console.error('Error fetching solved problems:', error);
//         setSolvedProblems([]);
//       }
//     };

//     fetchProblems();
//     if (user) fetchSolvedProblems();
//   }, [user]);

//   const handleLogout = () => {
//     dispatch(logoutUser());
//     setSolvedProblems([]);
//   };

//   const filteredProblems = problems.filter(problem => {
//     const difficultyMatch = filters.difficulty === 'all' || problem.difficulty === filters.difficulty;
//     const tagMatch = filters.tag === 'all' || problem.tags === filters.tag;
//     const statusMatch = filters.status === 'all' ||
//       (filters.status === 'solved' &&
//         Array.isArray(solvedProblems) &&
//         solvedProblems.some(sp => sp._id?.toString() === problem._id?.toString()));
//     return difficultyMatch && tagMatch && statusMatch;
//   });

//   return (
//     <div className="min-h-screen bg-base-200">
//       {/* Navbar */}
//       <nav className="navbar bg-base-100 shadow-lg px-4">
//         <div className="flex-1">
//           <NavLink to="/" className="btn btn-ghost text-xl">LeetCode</NavLink>
//         </div>
//         <div className="flex-none gap-4">
//           <div className="dropdown dropdown-end">
//             <div tabIndex={0} className="btn btn-ghost">{user?.firstName}</div>
//             <ul className="mt-3 p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-52">
//               <li><button onClick={handleLogout}>Logout</button></li>
//               {user?.role === 'admin' && <li><NavLink to="/admin">Admin</NavLink></li>}
//             </ul>
//           </div>
//         </div>
//       </nav>

//       {/* Main Content */}
//       <div className="container mx-auto p-4">
//         {/* Filters */}
//         <div className="flex flex-wrap gap-4 mb-6">
//           <select
//             className="select select-bordered"
//             value={filters.status}
//             onChange={(e) => setFilters({ ...filters, status: e.target.value })}
//           >
//             <option value="all">All Problems</option>
//             <option value="solved">Solved Problems</option>
//           </select>

//           <select
//             className="select select-bordered"
//             value={filters.difficulty}
//             onChange={(e) => setFilters({ ...filters, difficulty: e.target.value })}
//           >
//             <option value="all">All Difficulties</option>
//             <option value="easy">Easy</option>
//             <option value="medium">Medium</option>
//             <option value="hard">Hard</option>
//           </select>

//           <select
//             className="select select-bordered"
//             value={filters.tag}
//             onChange={(e) => setFilters({ ...filters, tag: e.target.value })}
//           >
//             <option value="all">All Tags</option>
//             <option value="array">Array</option>
//             <option value="linkedList">Linked List</option>
//             <option value="graph">Graph</option>
//             <option value="dp">DP</option>
//           </select>
//         </div>

//         {/* Problem List */}
//         <div className="grid gap-4">
//           {filteredProblems.map(problem => (
//             <div key={problem._id} className="card bg-base-100 shadow-xl">
//               <div className="card-body">
//                 <div className="flex items-center justify-between">
//                   <h2 className="card-title">
//                     <NavLink to={`/problem/${problem._id}`} className="hover:text-primary">
//                       {problem.title}
//                     </NavLink>
//                   </h2>

//                   {/* ✅ Show Solved Badge if matched */}
//                   {Array.isArray(solvedProblems) &&
//                     solvedProblems.some(sp => sp._id?.toString() === problem._id?.toString()) && (
//                       <div className="badge badge-success gap-2">
//                         <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
//                           <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
//                         </svg>
//                         Solved
//                       </div>
//                   )}
//                 </div>

//                 <div className="flex gap-2">
//                   <div className={`badge ${getDifficultyBadgeColor(problem.difficulty)}`}>
//                     {problem.difficulty}
//                   </div>
//                   <div className="badge badge-info">
//                     {problem.tags}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// const getDifficultyBadgeColor = (difficulty) => {
//   switch (difficulty?.toLowerCase()) {
//     case 'easy': return 'badge-success';
//     case 'medium': return 'badge-warning';
//     case 'hard': return 'badge-error';
//     default: return 'badge-neutral';
//   }
// };

// export default Homepage;


import { useEffect, useState } from 'react';
import { NavLink } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import axiosClient from '../utils/axiosClient';
import { logoutUser } from '../authSlice';
import { motion, AnimatePresence } from 'framer-motion';

function Homepage() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [problems, setProblems] = useState([]);
  const [solvedProblems, setSolvedProblems] = useState([]);
  const [filters, setFilters] = useState({
    difficulty: 'all',
    tag: 'all',
    status: 'all',
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  const [theme, setTheme] = useState('light');
  useEffect(() => {
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme) setTheme(storedTheme);
  }, []);
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const fetchProblems = async () => {
      try {
        setIsLoading(true);
        const { data } = await axiosClient.get('/problem/getAllProblem');
        setProblems(data);
      } catch (error) {
        console.error('Error fetching problems:', error);
      } finally {
        setIsLoading(false);
      }
    };
    const fetchSolvedProblems = async () => {
      try {
        const { data } = await axiosClient.get('/problem/problemSolvedByUser');
        setSolvedProblems(Array.isArray(data.problems) ? data.problems : []);
      } catch {
        setSolvedProblems([]);
      }
    };
    fetchProblems();
    if (user) fetchSolvedProblems();
  }, [user]);

  const handleLogout = () => {
    dispatch(logoutUser());
    setSolvedProblems([]);
  };

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const filteredProblems = problems
    .filter((problem) => {
      const difficultyMatch = filters.difficulty === 'all' || problem.difficulty === filters.difficulty;
      // FIXED: Handle array of tags instead of direct string comparison
      const tagMatch =
        filters.tag === 'all' ||
        (Array.isArray(problem.tags)
          ? problem.tags.includes(filters.tag)
          : problem.tags === filters.tag);
      const statusMatch =
        filters.status === 'all' ||
        (filters.status === 'solved' &&
          Array.isArray(solvedProblems) &&
          solvedProblems.some((sp) => sp._id?.toString() === problem._id?.toString()));
      const searchMatch =
        problem.title.toLowerCase().includes(searchQuery.toLowerCase());
      return difficultyMatch && tagMatch && statusMatch && searchMatch;
    })
    .sort((a, b) => {
      const difficultyOrder = { easy: 1, medium: 2, hard: 3 };
      return difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty];
    });

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-300 overflow-x-hidden">
      {/* Animated background blobs */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        className="pointer-events-none absolute z-0 top-[-15%] left-[-7%] w-[35vw] h-[35vw] rounded-full bg-gradient-to-tr from-indigo-300/50 via-purple-200/30 to-transparent blur-3xl"
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        className="pointer-events-none absolute z-0 bottom-[-10%] right-[-7%] w-[38vw] h-[38vw] rounded-full bg-gradient-to-tr from-indigo-400/50 via-purple-300/30 to-transparent blur-3xl"
      />

      {/* Navbar */}
      <nav className="navbar shadow-lg bg-white dark:bg-gray-900 px-4 py-3 sticky top-0 z-50 flex justify-between items-center backdrop-blur-md bg-opacity-90 dark:bg-opacity-90">
        <div className="flex items-center gap-6">
          <NavLink
            to="/"
            className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600 dark:from-purple-400 dark:to-indigo-400 flex items-center"
          >
            <motion.div
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="bg-gradient-to-r from-purple-600 to-indigo-600 dark:from-purple-500 dark:to-indigo-500 w-8 h-8 rounded-lg flex items-center justify-center mr-2 shadow-lg"
            >
              <span className="text-white text-xl">⚡</span>
            </motion.div>
            CodeVerse
          </NavLink>
        </div>
        <div className="flex items-center gap-4">
          <motion.button
            whileTap={{ rotate: 150 }}
            className="rounded-full border-none shadow hover:bg-gray-200 hover:dark:bg-gray-800 p-2 mr-2 text-xl"
            aria-label="Toggle dark mode"
            onClick={toggleTheme}
          >
            {theme === 'dark'
              ? <span className="text-yellow-300">🌙</span>
              : <span className="text-indigo-500">☀️</span>
            }
          </motion.button>
          <div className="dropdown dropdown-end">
            <div tabIndex={0} className="btn btn-outline rounded-full px-4 py-2 bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-gray-800 dark:to-gray-800 border-0 hover:from-purple-100 hover:to-indigo-100 dark:hover:from-gray-700 dark:hover:to-gray-700 transition-all shadow-sm flex items-center gap-2">
              <div className="bg-gradient-to-r from-purple-500 to-indigo-500 w-6 h-6 rounded-full flex items-center justify-center text-white text-xs animate-bounce">
                {user?.firstName?.charAt(0) || 'G'}
              </div>
              {user?.firstName || 'Guest'}
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </div>
            <ul className="mt-3 p-2 shadow-lg menu dropdown-content bg-white dark:bg-gray-800 rounded-lg w-44 backdrop-blur-sm bg-opacity-90 dark:bg-opacity-90 border border-gray-200 dark:border-gray-700">
              {user?.role === 'admin' && (
                <li>
                  <NavLink to="/admin"
                    className="hover:bg-purple-50 dark:hover:bg-gray-700 rounded-md px-3 py-2 flex items-center gap-2 text-sm transition-colors"
                  >🛠 Admin Panel</NavLink>
                </li>
              )}
              {user ? (
                <li>
                  <button
                    onClick={handleLogout}
                    className="text-red-500 hover:bg-red-50 dark:hover:bg-gray-700 rounded-md px-3 py-2 flex items-center gap-2 text-sm transition-colors"
                  >🚪 Logout</button>
                </li>
              ) : (
                <li>
                  <NavLink
                    to="/login"
                    className="hover:bg-purple-50 dark:hover:bg-gray-700 rounded-md px-3 py-2 flex items-center gap-2 text-sm transition-colors"
                  >🔐 Login
                  </NavLink>
                </li>
              )}
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 container mx-auto px-4 py-16 flex flex-col items-center text-center">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-purple-600 via-indigo-600 to-fuchsia-500 dark:from-purple-400 dark:to-indigo-300 bg-clip-text text-transparent animate-gradient-x"
        >
          <span className="block animate-shimmer bg-shimmer bg-clip-text text-transparent">
            Master Coding Challenges 🚀
          </span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.9 }}
          className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mb-10"
        >
          Sharpen your problem-solving skills with our curated collection of coding challenges.<br />Practice with real-world problems and track your progress.
        </motion.p>
        <div className="flex gap-4">
          <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}>
            {user ? (
              <NavLink
                to="/problems"
                className="px-7 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-full font-semibold shadow-lg hover:scale-105 duration-200 focus:outline-none"
              >Start Solving</NavLink>
            ) : (
              <NavLink
                to="/register"
                className="px-7 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-full font-semibold shadow-lg hover:scale-105 duration-200 focus:outline-none"
              >Join Now</NavLink>
            )}
          </motion.div>
          <motion.button
            whileHover={{ scale: 1.08, x: 2 }}
            whileTap={{ scale: 0.94 }}
            className="px-7 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200 rounded-full font-semibold shadow hover:shadow-md transition"
            onClick={() => window.scrollTo({ top: 450, behavior: 'smooth' })}
          >Learn More</motion.button>
        </div>
      </section>

      {/* Stats Section */}

      <div className="container mx-auto px-4 mb-12">
        <div className="bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-gray-800 dark:to-gray-800 rounded-2xl p-6 shadow-md border border-gray-100 dark:border-gray-700">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4">
              <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">
                500+
              </div>
              <div className="text-gray-600 dark:text-gray-300">
                Coding Problems
              </div>
            </div>
            <div className="text-center p-4">
              <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">
                85%
              </div>
              <div className="text-gray-600 dark:text-gray-300">
                Average Success Rate
              </div>
            </div>
            <div className="text-center p-4">
              <div className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">
                10k+
              </div>
              <div className="text-gray-600 dark:text-gray-300">
                Active Developers
              </div>
            </div>
          </div>
        </div>
      </div>


      {/* Filter/Search Section */}
      <main className="relative z-10 container mx-auto px-4 py-8">
        <div className="flex flex-wrap justify-between items-center mb-8 gap-4">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
            Coding Challenges
          </h2>
          <div className="flex flex-wrap gap-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search problems..."
                className="pl-10 pr-4 py-2 w-60 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute left-3 top-2.5 text-gray-400 pointer-events-none" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
              </svg>
            </div>
            <Select
              value={filters.status}
              onChange={(v) => setFilters({ ...filters, status: v })}
              options={[
                { label: 'All Problems', value: 'all' },
                { label: 'Solved Only', value: 'solved' },
              ]}
            />
            <Select
              value={filters.difficulty}
              onChange={(v) => setFilters({ ...filters, difficulty: v })}
              options={[
                { label: 'All Difficulty', value: 'all' },
                { label: 'Easy', value: 'easy' },
                { label: 'Medium', value: 'medium' },
                { label: 'Hard', value: 'hard' },
              ]}
            />
            <Select
              value={filters.tag}
              onChange={(v) => setFilters({ ...filters, tag: v })}
              options={[
                { label: 'All Tags', value: 'all' },
                { label: 'Array', value: 'array' },
                { label: 'Linked List', value: 'linkedList' },
                { label: 'Graph', value: 'graph' },
                { label: 'Dynamic Programming', value: 'dp' },
                { label: 'Tree', value: 'tree' },
                { label: 'String', value: 'string' },
              ]}
            />
          </div>
        </div>
        {/* Loading State */}
        {isLoading && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <motion.div
                key={i}
                className="card bg-white dark:bg-gray-800 shadow-md border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden animate-pulse"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
              >
                <div className="card-body p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
                    <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-1/4"></div>
                  </div>
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full mb-4"></div>
                  <div className="flex gap-2">
                    <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-16"></div>
                    <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-20"></div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
        {/* Problem List */}
        {!isLoading && (
          <>
            <motion.div
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
              initial="hidden"
              animate="visible"
              variants={{
                visible: { transition: { staggerChildren: 0.09 } },
              }}
            >
              <AnimatePresence>
                {filteredProblems.map((problem) => (
                  <motion.div
                    layout
                    key={problem._id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55 }}
                    whileHover={{ scale: 1.025, boxShadow: '0 5px 30px 0 #a78bfa22' }}
                  >
                    <NavLink
                      to={`/problem/${problem._id}`}
                      className="card bg-white dark:bg-gray-800 shadow-md border border-gray-200 dark:border-gray-700 hover:shadow-xl transition duration-300 rounded-xl overflow-hidden transform hover:-translate-y-1 hover:border-indigo-500 dark:hover:border-indigo-400 group"
                    >
                      <div className="card-body p-6">
                        <div className="flex items-center justify-between mb-3">
                          <h2 className="card-title text-lg font-semibold text-gray-800 dark:text-gray-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                            {problem.title}
                          </h2>
                          {Array.isArray(solvedProblems) &&
                            solvedProblems.some(
                              (sp) => sp._id?.toString() === problem._id?.toString()
                            ) && (
                              <motion.div
                                initial={{ scale: 0.7, opacity: 0.6 }}
                                animate={{ scale: [1.05, 0.95, 1], opacity: 1 }}
                                transition={{ duration: 0.7, repeat: Infinity, repeatType: 'mirror' }}
                                className="badge badge-success bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 flex gap-1 items-center px-2 py-1 rounded-full text-xs"
                              >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                                Solved
                              </motion.div>
                            )}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <div className={`${getDifficultyBadgeColor(problem.difficulty)} capitalize px-3 py-1 rounded-full text-xs`}>
                            {problem.difficulty}
                          </div>
                          <div className="badge badge-info bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200 capitalize px-3 py-1 rounded-full text-xs">
                            {/* FIXED: Display first tag if tags is an array */}
                            {Array.isArray(problem.tags)
                              ? problem.tags[0]
                              : problem.tags}
                          </div>
                        </div>
                      </div>
                    </NavLink>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
            {filteredProblems.length === 0 && (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.35 }}
                className="text-center py-16"
              >
                <div className="inline-block p-4 bg-gray-100 dark:bg-gray-800 rounded-full mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-medium text-gray-800 dark:text-gray-200 mb-2">
                  No problems found
                </h3>
                <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
                  Try adjusting your filters or search query to find what you're looking for.
                </p>
              </motion.div>
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 mt-12 py-8 relative z-10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <NavLink
                to="/"
                className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600 dark:from-purple-400 dark:to-indigo-400"
              >
                CodeVerse
              </NavLink>
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                Master coding challenges. Level up your skills.
              </p>
            </div>
            <div className="flex gap-4">
              {['twitter', 'instagram', 'linkedin'].map((icon, idx) => (
                <motion.a
                  key={icon}
                  href="#"
                  whileHover={{ y: -4, scale: 1.11 }}
                  className="text-gray-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                >
                  <i className={`fab fa-${icon} text-xl`} />
                </motion.a>
              ))}
            </div>
          </div>
          <div className="border-t border-gray-200 dark:border-gray-800 mt-8 pt-8 text-center text-gray-500 dark:text-gray-400 text-sm">
            © {new Date().getFullYear()} CodeVerse. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

// Statbox with animated numbers and shimmer
const StatBox = ({ number, label, color }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.7 }}
    className={`text-center p-4`}
  >
    <motion.div
      className={`text-3xl font-bold mb-2 bg-gradient-to-r from-${color}-600 to-${color}-400 bg-clip-text text-transparent animate-shimmer`}
      style={{
        backgroundSize: '200% 100%',
        backgroundPosition: 'right center'
      }}
    >
      {number}
    </motion.div>
    <div className="text-gray-600 dark:text-gray-300">{label}</div>
  </motion.div>
);

function Select({ value, onChange, options }) {
  return (
    <select
      className="select select-bordered w-40 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
      value={value}
      onChange={e => onChange(e.target.value)}
    >
      {options.map(opt =>
        <option value={opt.value} key={opt.value}>{opt.label}</option>
      )}
    </select>
  );
}

const getDifficultyBadgeColor = (difficulty) => {
  switch (difficulty?.toLowerCase()) {
    case 'easy': return 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200';
    case 'medium': return 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200';
    case 'hard': return 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200';
    default: return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200';
  }
};

export default Homepage;
