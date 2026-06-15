import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import CreatePost from "../components/CreatePost";
import PostCard from "../components/PostCard";

const Home = () => {
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const getCurrentUser = async () => {
    try {
      const { data } = await api.get("/auth/me");
      setUser(data.user);
    } catch (error) {
      console.log(error);
    }
  };

  const getPosts = async () => {
    try {
      const { data } = await api.get("/posts");
      setPosts(data.posts);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
      setUser(null);
      window.location.reload();
    } catch (error) {
      console.log(error);
    }
  };

  const handleRefresh = () => {
    setRefreshing(true);
    getPosts();
  };

  useEffect(() => {
    getCurrentUser();
    getPosts();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navbar user={user} handleLogout={handleLogout} />


   
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-8">
          
        <div className="lg:w-1/3">
  {user ? (
    <div className="sticky top-24">
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-black to-gray-800 px-6 py-4">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <h3 className="text-white font-semibold text-lg">
              Create New Post
            </h3>
          </div>
        </div>
        <div className="p-6">
          <CreatePost getPosts={getPosts}  />
        </div>
      </div>
    </div>
  ) : (
    <div className="sticky top-24">
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 p-8 text-center">
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-black mb-3">Join the Community</h3>
        <p className="text-gray-500 mb-6">Login to create posts and interact with others</p>
        <div className="space-y-3">
          <a 
            href="/login" 
            className="block bg-black text-white px-4 py-3 rounded-xl font-semibold hover:bg-gray-800 transition-all duration-300"
          >
            Login
          </a>
          <a 
            href="/signup" 
            className="block border-2 border-black text-black px-4 py-3 rounded-xl font-semibold hover:bg-black hover:text-white transition-all duration-300"
          >
            Signup
          </a>
        </div>
      </div>
    </div>
  )}
</div>

            {/* RIGHT COLUMN - Posts Feed */}
            <div className="lg:w-2/3">
              {/* Posts Header with Refresh */}
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-black tracking-tight">
                    Feed
                  </h2>
                  <p className="text-gray-500 text-sm mt-1">
                    {posts.length} {posts.length === 1 ? "post" : "posts"} available
                  </p>
                </div>
                
                {/* Refresh Button */}
                <button
                  onClick={handleRefresh}
                  disabled={refreshing}
                  className="bg-black text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-gray-800 transition-all duration-300 flex items-center gap-2 disabled:opacity-50"
                >
                  <svg 
                    className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`} 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  {refreshing ? "Refreshing..." : "Refresh"}
                </button>
              </div>

              {/* Loading State */}
              {loading && (
                <div className="space-y-4">
                  {[1, 2, 3].map((n) => (
                    <div key={n} className="bg-white rounded-2xl p-6 shadow-sm animate-pulse">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
                        <div className="flex-1">
                          <div className="h-4 bg-gray-200 rounded w-32 mb-2"></div>
                          <div className="h-3 bg-gray-200 rounded w-24"></div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="h-4 bg-gray-200 rounded w-full"></div>
                        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Posts Grid */}
              {!loading && (
                <>
                  {posts.length > 0 ? (
                    <div className="space-y-6">
                      {posts.map((post, index) => (
                        <div
                          key={post._id}
                          className="transform transition-all duration-300 hover:translate-y-[-4px] animate-fadeInUp"
                          style={{ animationDelay: `${index * 0.05}s` }}
                        >
                          <PostCard
                            post={post}
                            user={user}
                            getPosts={getPosts}
                          />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-gray-100">
                      <div className="mb-4">
                        <svg className="w-20 h-20 mx-auto text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                        </svg>
                      </div>
                      <h3 className="text-xl font-semibold text-gray-700 mb-2">
                        No posts yet
                      </h3>
                      <p className="text-gray-500">
                        {user 
                          ? "Be the first one to create a post!" 
                          : "Login to see posts from the community"}
                      </p>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.5s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  );
};

export default Home;