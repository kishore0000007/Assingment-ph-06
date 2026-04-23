  const plans = [
  {
    name: "Starter",
    price: "$0/month",
    features: [
      "Access to 10 free tools",
      "Basic templates",
      "Community support",
      "1 project per month",
      "Unlimited projects",
      "Cloud sync",
      "Advanced analytics"
    ],
    popular: false
  },
  {
    name: "Pro",
    price: "$29/month",
    features: [
      "Access to all premium tools",
      "Unlimited templates",
      "Priority support",
      "Unlimited projects",
      "Cloud sync",
      "Advanced analytics"
    ],
    popular: true
  },
  {
    name: "Enterprise",
    price: "$99/month",
    features: [
      "Everything in Pro",
      "Team collaboration",
      "Custom integrations",
      "Dedicated support",
      "SLA guarantee",
      "Unlimited projects",
      "Cloud sync",
      "Advanced analytics"
    ],
    popular: false
  }
];

const Uo = () => {
  return (
    <div className="py-20 px-4 bg-base-200 mt-20">
      
      
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold">Simple, Transparent Pricing</h2>
        <p className="text-gray-500 mt-2">
          Choose the plan that fits your needs. Upgrade anytime.
        </p>
      </div>

       
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`rounded-xl p-6 transition-all duration-300
            ${plan.popular
              ? "bg-linear-to-b from-purple-600 to-pink-500 text-white scale-105 shadow-2xl"
              : "bg-white shadow-md"}
            `}
          >

             
            {plan.popular && (
              <div className="text-center mb-4">
                <span className="bg-yellow-400 text-black text-xs px-3 py-1 rounded-full">
                  Most Popular
                </span>
              </div>
            )}

             
            <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
            <p className="text-3xl font-bold mb-4">{plan.price}</p>

             
            <ul className="space-y-2 text-sm mb-6">
              {plan.features.map((f, i) => (
                <li key={i}>✔ {f}</li>
              ))}
            </ul>

            <div className="mt-4">
              <button
                className={`w-full py-2 rounded-lg font-semibold
                ${plan.popular
                  ? "bg-white text-purple-600"
                  : "bg-purple-600 text-white"}
                `}
              >
                {plan.popular ? "Start Pro Trial" : "Get Started"}
              </button>
            </div>

          </div>
        ))}

      </div>
    </div>
  );
};

export default Uo;
