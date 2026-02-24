import React, { useState } from "react";
import TickURL from "../assets/tick.svg?url";

export default function PricingCard(): React.JSX.Element {
    const [plan, setPlan] = useState<"yearly" | "monthly">("yearly");
    const features = [
        "Unlimited Imports",
        "Priority Support",
        "Bulk imports (Coming Soon)",
        "Auto-layout (Coming Soon)",
        "Multiple Viewports (Coming Soon)",
        "Light and Dark mode Import (Coming Soon)",
    ];

    const paymentUrl =
        plan === "yearly"
            ? import.meta.env.PUBLIC_PAYMENT_URL_Yearly
            : import.meta.env.PUBLIC_PAYMENT_URL_Monthly;

    return (
        <div className="flex flex-col gap-5 items-center justify-center">
            <div
                className="flex bg-[#F8F8F8] py-1.75 px-2.25 rounded-4xl h-fit w-fit items-center text-[#848199]"
                style={{ boxShadow: "0 0 4px rgba(0,0,0,0.25)" }}
            >
                <button
                    type="button"
                    data-plan={plan}
                    onClick={() => setPlan("yearly")}
                    className="px-5 cursor-pointer data-[plan=yearly]:bg-linear-to-b data-[plan=yearly]:from-[#3179FE] data-[plan=yearly]:to-[#055EFE] data-[plan=yearly]:text-white data-[plan=yearly]:rounded-4xl data-[plan=yearly]:py-2"
                >
                    Yearly
                </button>
                <button
                    type="button"
                    data-plan={plan}
                    onClick={() => setPlan("monthly")}
                    className="px-5 cursor-pointer data-[plan=monthly]:bg-linear-to-b data-[plan=monthly]:from-[#3179FE] data-[plan=monthly]:to-[#055EFE] data-[plan=monthly]:text-white data-[plan=monthly]:rounded-4xl data-[plan=monthly]:py-2"
                >
                    Monthly
                </button>
            </div>
            <div
                className="flex py-1.5 px-1.75 bg-[#F8F8F8] rounded-[18px] flex-col"
                style={{ boxShadow: "0 0 4px rgba(0,0,0,0.25)" }}
            >
                <div className="w-70.5 bg-linear-to-b from-[#3179FE] to-[#055EFE] text-white p-3 rounded-[13px]">
                    <div className="rounded-full bg-[#FAFEFF]/8 w-fit px-3.25 py-[3.5px]">
                        Pro
                    </div>
                    <div className="text-4xl mt-2.25 font-bold">
                        ${plan === "yearly" ? "7.99" : "9.99"}
                        <span className="text-xs font-normal">/month</span>
                    </div>
                    <div className="mt-2.25">Ideal for Power users</div>
                    <button
                        type="button"
                        onClick={() => {
                            console.log("URL: ", paymentUrl);

                            window.open(paymentUrl, "_blank");
                        }}
                        style={{ boxShadow: "0 0 4px rgba(0,0,0,0.25)" }}
                        className="bg-white text-[#206FFE] w-full py-1 rounded-xl cursor-pointer mt-3.25"
                    >
                        Buy Pro
                    </button>
                </div>
                <div className="mt-3 flex flex-col gap-y-2 mb-3">
                    {features.map((feature) => (
                        <p
                            key={feature}
                            className="flex gap-x-2.25 text-xs items-center"
                        >
                            {/* <TickSVG /> */}
                            <img
                                src={TickURL}
                                alt=""
                                aria-hidden="true"
                                className="w-4 h-4 inline-block"
                            />
                            {feature}
                        </p>
                    ))}
                </div>
            </div>
        </div>
    );
}
