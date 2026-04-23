 import userImg from "./user.png";
import packageImg from "./package.png";
import rocketImg from "./rocket.png";

const Login = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20">

      <div className="w-full max-w-md text-center mb-10">
        <h2 className="text-3xl font-bold">
          Simple, Transparent Pricing
        </h2>
        <p className="text-sm text-gray-600">
          Choose the plan that fits your needs. Upgrade or downgrade anytime.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        <div className="text-center p-4 shadow rounded-lg">
          <img src={userImg} alt="User" className="mx-auto mb-3 w-16" />
          <h2 className="font-bold text-2xl">Create Account</h2>
          <p className="text-sm text-gray-600">
            Browse our catalog and select the tools that fit your needs.
          </p>
        </div>

        <div className="text-center p-4 shadow rounded-lg">
          <img src={packageImg} alt="Package" className="mx-auto mb-3 w-16" />
          <h2 className="font-bold text-2xl">Choose Plan</h2>
          <p className="text-sm text-gray-600">
            Download and start using your premium tools immediately.
          </p>
        </div>

        <div className="text-center p-4 shadow rounded-lg">
          <img src={rocketImg} alt="Rocket" className="mx-auto mb-3 w-16" />
          <h2 className="font-semibold text-2xl">Get Started</h2>
          <p className="text-sm text-gray-600">
            Start using the service instantly after signup.
          </p>
        </div>

      </div>
    </div>
  );
};

export default Login;