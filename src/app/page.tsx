import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  ArrowDownToLine,
  CheckCircle,
  Shield,
  Star,
  Lock,
  ReplyIcon,
  Infinity,
} from "lucide-react";
import Link from "next/link";

const perks = [
  {
    name: "Instant Delivery",
    icon: ArrowDownToLine,
    description:
      "Get your assets delivered to your email instantly after purchase",
  },
  {
    name: "Guaranteed Quality",
    icon: CheckCircle,
    description:
      "Every asset in our marketplace is vetted by our team to ensure high quality standards",
  },
  {
    name: "Third-Party Feedback",
    icon: Star,
    description:
      "See how our assets hold up based on user feedback on other platforms",
  },
  {
    name: "24/7 Customer Support",
    icon: Shield,
    description:
      "Get help whenever you need it with our round-the-clock customer support",
  },
  {
    name: "Password Secured",
    icon: Lock,
    description: "All our files are password secured for your safety",
  },
  {
    name: "Unlimited Downloads",
    icon: Infinity,
    description: "Download your assets as many times as you want",
  },
];

export default function Home() {
  return (
    <>
      <MaxWidthWrapper>
        <div className="py-20 mx-auto text-center flex flex-col items-center max-w-3xl ">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight lg:text-7xl">
            Your marketplace for high-quality{" "}
            <span className="text-blue-600">digital assets</span>
          </h1>
          <p className="mt-6 text-lg max-w-prose text-muted-foreground">
            welcome to DigitalHippo. The #1 marketplace for high-quality digital
            assets
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-6">
            <Link className={buttonVariants()} href="/products">
              Browse Trending{" "}
            </Link>

            <Button variant="ghost">Our Quality Promise &rarr;</Button>
          </div>
        </div>

        {/* TODO: list products */}
      </MaxWidthWrapper>

      <section className="border-t border-gray-200 bg-gray-50">
        <MaxWidthWrapper className="py-20">
          <div className="grid grid-cols-1 gap-y-12 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-5">
            {perks.map((perk) => (
              <div
                className="text-center md:flex md:items-start md:text-left lg:block lg:text-center"
                key={perk.name}
              >
                <div className="md:shrink-0 flex justify-center">
                  <div className="h-16 w-16 flex items-center justify-center rounded-full bg-blue-100 text-blue-900">
                    {<perk.icon className="w-1/3 h-1/3 " />}
                  </div>
                </div>
                <div className="mt-6 md:ml-4 md:mt-0 lg:ml-0 lg:mt-6">
                  <h3 className="text-base font-medium text-gray-900">
                    {perk.name}
                  </h3>
                  <p className="mt-3 text-sm text-muted-foreground">
                    {perk.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </MaxWidthWrapper>
      </section>
    </>
  );
}
