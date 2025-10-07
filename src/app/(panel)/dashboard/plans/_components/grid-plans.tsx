import { 
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
    CardFooter,
} from "@/components/ui/card"
import { subscriptionPlans } from "@/utils/plans"
import { SubscriptionButton } from "./subscription-button"

export function GridPlans() {
    return(
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-2 md:gap-5">
            {subscriptionPlans.map((plan, index) => (
                <Card key={plan.id} className={`flex flex-col w-full mx-auto pt-0 ${index === 1 && "border-emerald-500"}`}>
                    {index === 1 &&
                        <div className="bg-emerald-500 w-full py-3 text-white rounded-t-xl">
                            <p className="text-center font-semibold">
                                PROMOÇÃO EXCLUSIVA
                            </p>
                        </div>
                    }
                    <CardHeader>
                        <CardTitle className="text-xl md:text-2xl">
                            {plan.name}
                        </CardTitle>
                        <CardDescription>
                            {plan.description}
                        </CardDescription>
                    </CardHeader>

                    <CardContent>
                        <ul>
                            {plan.features.map((feature, index) => (
                                <li key={index} className="text-sm md:text-base list-disc list-inside text-gray-600">
                                    {feature}
                                </li>
                            ))}
                        </ul>

                        <div className="mt-4">
                            <p className="text-gray-600 line-through">{plan.oldPrice}</p>
                            <p className="text-black text-2xl font-bold">{plan.price}</p>
                        </div>
                    </CardContent>
                    <CardFooter>
                        <SubscriptionButton type={plan.id === "BASIC" ? "BASIC" : "PROFESSIONAL" }/>
                    </CardFooter>
                </Card>
            ))}
        </section>
    )
}