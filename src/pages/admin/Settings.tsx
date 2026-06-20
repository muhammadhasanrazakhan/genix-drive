import { useLocation } from "react-router-dom";
import { Mail, Phone, User } from "lucide-react";
import { TextField } from "../../components/sharedui/Input";

const Settings = () => {
  const location = useLocation();

  // React Router se state extraction (with fallbacks if accessed directly)
  const { username, email, phone } = location.state || {
    username: "Guest User",
    email: "No email provided",
    phone: "",
  };

  // Generate First Letter for Initial Avatar (WhatsApp Style)
  const firstLetter = username.charAt(0).toUpperCase();

  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm ring-1 ring-black/5">
      <div className="flex items-center gap-4">
        {/* Dynamic Initials Avatar */}
        <div className="w-16 h-16 rounded-full bg-purple-600 text-white flex items-center justify-center text-xl font-bold uppercase shadow-sm shrink-0">
          {firstLetter}
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">{username}</h2>
          <p className="text-gray-600 text-sm">{email}</p>
        </div>
      </div>

      <form className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={(e) => e.preventDefault()}>
        <TextField
          label="Full Name"
          placeholder="Your First Name"
          value={username}
          // readOnly
          leftIcon={<User className="w-5 h-5" />}
        />
        <TextField
          label="Email"
          type="email"
          placeholder="Email"
          value={email}
          // readOnly
          leftIcon={<Mail className="w-5 h-5" />}
        />
        <TextField
          label="Number"
          type="tel"
          placeholder="Number"
          value={phone || "N/A"}
          // readOnly
          leftIcon={<Phone className="w-5 h-5" />}
        />
      </form>
    </div>
  );
};

export default Settings;