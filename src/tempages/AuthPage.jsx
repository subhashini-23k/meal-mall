
export default function AuthPage() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">

      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl p-5 grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Left Side */}
        <div className="bg-orange-500 rounded-3xl p-8 text-white flex flex-col justify-center">

          <h1 className="text-3xl font-bold leading-tight">
            Simplify management with our dashboard.
          </h1>

          <p className="mt-4 text-sm leading-6 text-orange-50">
            Simplify your e-commerce management with our
            user-friendly admin dashboard.
          </p>

          <div className="mt-10 flex justify-center">
            <div className="text-8xl">👩‍💻</div>
          </div>

        </div>

        {/* Right Side */}
        <div className="flex flex-col justify-center px-4 py-6">

          {/* Logo and Heading */}
          <div className="text-center mb-6">

            <h2 className="text-2xl font-bold text-gray-800">
              🟠 E Spurt
            </h2>

            <h1 className="text-3xl font-bold mt-5 text-gray-800">
              Welcome Back
            </h1>

            <p className="text-gray-400 text-sm mt-2">
              Please login to your account
            </p>

          </div>

          {/* Email */}
          <label className="text-sm font-medium text-gray-700 mb-2">
            Email Address
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            className="w-full bg-gray-100 rounded-lg px-4 py-3 mb-4 outline-none focus:ring-2 focus:ring-orange-400"
          />

          {/* Password */}
          <label className="text-sm font-medium text-gray-700 mb-2">
            Password
          </label>

          <input
            type="password"
            placeholder="Enter your password"
            className="w-full bg-gray-100 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
          />

          {/* Forgot Password */}
          <p className="text-right text-xs text-orange-500 mt-3 mb-5 cursor-pointer">
            Forgot password?
          </p>

          {/* Login Button */}
          <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-semibold">
            Login
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 my-5">

            <div className="flex-1 border-t border-gray-200"></div>

            <span className="text-xs text-gray-400">
              Or Login with
            </span>

            <div className="flex-1 border-t border-gray-200"></div>

          </div>

          {/* Social Login */}
          <div className="grid grid-cols-2 gap-3">

            <button className="border border-gray-200 rounded-lg py-3 text-sm font-medium hover:bg-gray-50">
              🌐 Google
            </button>

            <button className="border border-gray-200 rounded-lg py-3 text-sm font-medium hover:bg-gray-50">
              🔵 Facebook
            </button>

          </div>

          {/* Register */}
          <p className="text-center text-xs text-gray-400 mt-5">
            Don't have an account?

            <span className="text-orange-500 font-semibold cursor-pointer ml-1">
              Register
            </span>
          </p>

        </div>

      </div>

    </div>
  );
}
