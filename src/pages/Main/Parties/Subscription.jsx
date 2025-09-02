import { Link } from "react-router-dom";

export default function Subscription() {
  const plans = [
    {
      plan: "Basic",
      price: 56,
      billing_cycle: "month",
      features: [
        "Create up to 5 offers per month",
        "Access to AI-powered pricing tool",
        "Basic task and calendar management",
      ],
      button: "Delete Plan",
    },
    {
      plan: "Pro",
      price: 199,
      billing_cycle: "month",
      features: [
        "Create unlimited offers",
        "Advanced AI suggestions and custom settings",
        "Integration with external calendars",
        "Priority customer support",
      ],
      button: "Delete Plan",
    },
    {
      plan: "Enterprise",
      price: 399,
      billing_cycle: "month",
      features: [
        "Tailored solutions for your business",
        "Dedicated account manager",
        "Advanced reporting and analytics",
        "Full system integrations",
      ],
      button: "Delete Plan",
    },
  ];

  return (
    <div className="flex flex-col items-center p-8 min-h-screen">
      <div className="w-full grid grid-cols-1 md:grid-cols-4 gap-8">
        {plans.map((plan, index) => (
          <div key={index} className="bg-white rounded-xl p-6 flex flex-col">
            <div className="flex flex-col justify-start items-start gap-4 mb-4">
              <span className="text-black font-medium text-[36px]">
                ${plan.price}
                <span className="text-[16px]">/{plan.billing_cycle}</span>
              </span>
              <div>
                <h3 className="text-[25px] font-semibold text-gray-800">
                  {plan.plan}
                </h3>
              </div>
              <div className="px-3 py-1 rounded-md"></div>
            </div>

            <hr className="mt-6 pb-10" />
            <ul className="space-y-3 mb-6 flex-grow">
              {plan.features.map((feature, featureIndex) => (
                <li key={featureIndex} className="flex items-center">
                  <div className="w-5 h-5 rounded-full bg-amber-500 flex items-center justify-center mr-3">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M10 0C4.47715 0 0 4.47715 0 10C0 15.5228 4.47715 20 10 20C15.5228 20 20 15.5228 20 10C19.9936 4.47982 15.5202 0.00642897 10 0Z"
                        fill="#D1FAE5"
                      />
                      <path
                        d="M15.7725 6.83313L10.0683 14.574C9.93231 14.7545 9.72945 14.8727 9.50536 14.9022C9.28127 14.9316 9.05475 14.8698 8.87668 14.7306L4.80334 11.474C4.4439 11.1863 4.3857 10.6617 4.67334 10.3023C4.96099 9.94285 5.48557 9.88465 5.84501 10.1723L9.24168 12.8898L14.4308 5.8473C14.601 5.59195 14.8977 5.45078 15.2032 5.47983C15.5087 5.50887 15.7734 5.70344 15.8924 5.98627C16.0114 6.26911 15.9653 6.59445 15.7725 6.83313Z"
                        fill="#059669"
                      />
                    </svg>
                  </div>
                  <span className="text-[16px] text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>

            <button className="w-full py-3 bg-[#059669] hover:bg-[#059669] text-white rounded-full mt-4 transition-colors">
              {plan.button}
            </button>
          </div>
        ))}
         <div className=" w-[300px]">
        <Link
          to="/add-item"
          className="flex items-center px-6 py-3 bg-[#059669] text-white rounded-full transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 mr-2"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z"
              clipRule="evenodd"
            />
          </svg>
          Add New Subscription
        </Link>
      </div>
      </div>

     
    </div>
  );
}