import { useState } from "react";
import ab1 from "../../assets/login.png";
import Button from "../../components/Button";
import SubHeading from "../../components/sharedui/SubHeading";
import { TextField } from "../../components/sharedui/Input";
import axios, { AxiosError } from "axios";
import { Lock, EyeOff, Eye, RectangleEllipsis } from "lucide-react";
import toast from "react-hot-toast";
import { Link, useNavigate, useLocation } from "react-router-dom";

const ResetPassword = () => {
  const location = useLocation();
  const { identifier, type } = location.state || { identifier: "", type: "email" };

  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [otpCode, setOTPCode] = useState<string>("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const navigate = useNavigate();

  const handleResetPassword = async () => {
    if (!password || !confirmPassword || !otpCode) {
      setError("Please enter all required fields");
      return;
    }

    if (password !== confirmPassword) {
      setError("New password and Confirm new password do not match");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const payload = {
        [type === "email" ? "email" : "phone"]: identifier,
        password,
        otp: otpCode,
      };

      const response = await axios.post(
        "https://aigenix-api-app-services.three-shelves.com/users/reset-password",
        payload,
        {
          headers: {
            "x-account-id": "aigenix-uat",
          },
        },
      );
      const data = response.data;
      if (data.success) {
        toast.success("Password reset successfully", { position: "top-center" });
        setTimeout(() => {
          navigate("/admin/login");
        }, 2000);
      }
    } catch (err) {
      // ✅ Handle errors properly
      const error = err as AxiosError<any>;
      if (error.response) {
        const resData = error.response.data;
        // Server responded with error
        setError(resData.msg || "Reset failed");
      } else if (error.request) {
        // No response from server
        setError("No response from server. Please try again.");
      } else {
        // Something else
        setError("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="px-6 py-12 md:py-20 font-cairo">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <div className="bg-white rounded-2xl p-8 ">
            <SubHeading size="4xl" weight="bold">
              Reset Password
            </SubHeading>
            <p className="text-gray-600 mb-6">Reset your password</p>
            <form className="space-y-4">
              <TextField
                type={showPassword ? "text" : "password"}
                placeholder="New password"
                leftIcon={<Lock className="w-5 h-5" />}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                rightIcon={
                  <button
                    type="button"
                    className="text-gray-500"
                    onClick={() => setShowPassword((v) => !v)}
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                }
              />
              <TextField
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm new password"
                leftIcon={<Lock className="w-5 h-5" />}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                rightIcon={
                  <button
                    type="button"
                    className="text-gray-500"
                    onClick={() => setShowConfirmPassword((v) => !v)}
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                }
              />
              <TextField
                maxLength={6}
                type="text"
                placeholder="Enter OTP code"
                leftIcon={<RectangleEllipsis className="w-5 h-5" />}
                onChange={(e) => setOTPCode(e.target.value)}
                value={otpCode}
              />
              {error && <p className="text-red-500 text-sm">{error}</p>}

              <Button
                size="lg"
                variant="secondary"
                isFullBtn={true}
                className="w-full"
                onClick={handleResetPassword}
                type="button"
                disabled={loading}
              >
                {loading ? "Loading..." : "Reset"}
              </Button>
              <p className="text-center text-sm text-gray-600">
                Don't have an account?{" "}
                <Link className="text-primary" to="/admin/signup">
                  Sign up
                </Link>
              </p>
            </form>
          </div>
          <div className="rounded-2xl overflow-hidden h-full">
            <img
              src={ab1}
              alt="Login visual"
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResetPassword;
