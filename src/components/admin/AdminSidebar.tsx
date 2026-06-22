import React, { useEffect, useState } from "react";
// import ab1 from "../../assets/admin/5.png";
import { Home, Settings, CreditCard } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Button from "../Button";
import toast from "react-hot-toast";
import axios from "axios";

// Interface for User Data based on your API response
interface UserData {
  id: string;
  userName: string;
  fullName: string;
  email: string;
  phone: string | null;
  avatar: string | null;
}

const AdminSidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // States for user data and loading
  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const isDashboard = location.pathname.endsWith("/admin/dashboard");
  const isSettings = location.pathname.endsWith("/admin/settings");
  const isSubscriptions = location.pathname.endsWith("/admin/subscriptions");
  const isOrder = location.pathname.endsWith("/admin/order");

  useEffect(() => {
    const fetchUserData = async () => {
      // 1. Token check karein
      const token = localStorage.getItem("accessToken");

      if (!token) {
        console.warn("Sidebar: No accessToken found in localStorage yet.");
        setLoading(false);
        return;
      }

      // Pure token string clean karein (quotes wagera remove karne ke liye)
      const cleanToken = token.replace(/^["']|["']$/g, '').trim();

      // Console mein check karein ke header sahi ban raha hai ya nahi
      console.log("Sending Header:", `Bearer ${cleanToken}`);

      try {
        const response = await axios.get(
          "https://aigenix-api-app-services.three-shelves.com/users/by-id",
          {
            headers: {
              "x-account-id": "aigenix-uat",
              "Authorization": `Bearer ${cleanToken}`,
            },
          }
        );

        if (response.data?.success) {
          setUser(response.data.data);
        }
      } catch (error: any) {
        console.error("Error fetching user data:", error);
        // Agar error response dekhna ho context ke sath
        if (error.response) {
          console.error("Backend Error Detail:", error.response.data);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  // Function to generate Initials Avatar
  const renderAvatar = () => {
    if (user?.avatar) {
      return (
        <img
          src={user.avatar}
          alt={user.fullName}
          className="w-16 h-16 rounded-full object-cover"
        />
      );
    }

    // Fallback: Get first letter of username or fullname
    const firstLetter = (user?.fullName || user?.userName || "U").charAt(0).toUpperCase();
    return (
      <div className="w-16 h-16 rounded-full bg-purple-600 text-white flex items-center justify-center text-xl font-bold uppercase shadow-sm">
        {firstLetter}
      </div>
    );
  };

  // Profile click handler to pass state (props) via router navigation
  const handleProfileClick = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate("/admin/settings", {
      state: {
        username: user?.userName || user?.fullName || "",
        email: user?.email || "",
        phone: user?.phone || "N/A",
      },
    });
  };

  return (
    <aside className="bg-white md:h-screen md:sticky md:top-0 p-6 md:p-8 border-r border-gray-100 md:col-span-2">
      <div className="flex flex-col items-center gap-2 border-b border-gray-100 pb-10">

        {/* Dynamic Avatar */}
        {loading ? (
          <div className="w-16 h-16 rounded-full bg-gray-200 animate-pulse" />
        ) : (
          renderAvatar()
        )}

        {/* Dynamic Username */}
        <p className="text-sm font-semibold text-gray-900 mt-2">
          {loading ? "Loading..." : user?.fullName || user?.userName || "Guest User"}
        </p>

        {/* Profile Link with State passing */}
        <button
          onClick={handleProfileClick}
          className="text-primary text-xs font-semibold hover:underline bg-transparent border-none cursor-pointer"
        >
          Profile
        </button>
      </div>

      <nav className="mt-8 space-y-3">
        <Link
          to="/admin/dashboard"
          className={`relative flex items-center text-sm gap-3 rounded-lg px-3 py-2 ${isDashboard ? "text-secondary" : "text-gray-700 hover:text-secondary"
            }`}
        >
          {isDashboard && (
            <span className="absolute -left-8 top-1/2 -translate-y-1/2 w-2 h-10 bg-primary rounded-tr-full rounded-br-full"></span>
          )}
          <Home size={18} />
          <span className="font-medium">Dashboard</span>
        </Link>

        <Link
          to="/admin/order"
          className={`text-sm relative flex items-center gap-3 rounded-lg px-3 py-2 ${isOrder ? "text-secondary" : "text-gray-700 hover:text-secondary"
            }`}
        >
          {isOrder && (
            <span className="absolute -left-8 top-1/2 -translate-y-1/2 w-2 h-10 bg-primary rounded-tr-full rounded-br-full"></span>
          )}
          <CreditCard size={18} />
          <span>Activate Plan</span>
        </Link>

        <Link
          to="/admin/settings"
          className={`text-sm relative flex items-center gap-3 rounded-lg px-3 py-2 ${isSettings ? "text-secondary" : "text-gray-700 hover:text-secondary"
            }`}
        >
          {isSettings && (
            <span className="absolute -left-8 top-1/2 -translate-y-1/2 w-2 h-10 bg-primary rounded-tr-full rounded-br-full"></span>
          )}
          <Settings size={18} />
          <span>Setting</span>
        </Link>

        <Link
          to="/admin/subscriptions"
          className={`text-sm relative flex items-center gap-3 rounded-lg px-3 py-2 ${isSubscriptions ? "text-secondary" : "text-gray-700 hover:text-secondary"
            }`}
        >
          {isSubscriptions && (
            <span className="absolute -left-8 top-1/2 -translate-y-1/2 w-2 h-10 bg-primary rounded-tr-full rounded-br-full"></span>
          )}
          <CreditCard size={18} />
          <span>Subscriptions</span>
        </Link>
      </nav>

      <Button
        className="!text-gray-900 !border !border-gray-900 mt-10 w-full"
        variant="outline"
        size="sm"
        isFullBtn
        onClick={() => {
          localStorage.clear();
          toast.success("Logout successfully");
          setTimeout(() => {
            navigate("/admin/login");
          }, 2000);
        }}
      >
        Logout
      </Button>
    </aside>
  );
};

export default AdminSidebar;