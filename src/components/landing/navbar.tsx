"use client";
import * as React from "react";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { Rocket } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

const Link = ({
  href,
  ...props
}: {
  href: string;
  children: React.ReactNode;
}) => {
  const pathname = usePathname();
  const isActive = href === pathname;

  return (
    <NavigationMenuLink asChild active={isActive}>
      <NextLink href={href} className="NavigationMenuLink" {...props} />
    </NavigationMenuLink>
  );
};

const saveTime: {
  title: string;
  href: string;
  description: string;
  hours: number;
}[] = [
  {
    title: "Landing Page",
    href: "#landing-page",
    hours: 2,
    description:
      "Component for a landing page with a hero section, features, testimonials, and a call to action.",
  },
  {
    title: "UI Kit",
    href: "#ui-kit",
    hours: 3,
    description:
      "Installation of Shadcn.ui and Magic.ui as well as Tailwind CSS and Radix UI.",
  },
  {
    title: "Authentication",
    href: "#authentication",
    hours: 4,
    description:
      "Connecting Auth.JS to the database and integrating it into the + Providers",
  },
  {
    title: "Payment",
    href: "#payment",
    hours: 4,
    description:
      "Integrating Lemon Squeezy into the application for payments and subscriptions with",
  },
  {
    title: "ORM and Database",
    href: "#database",
    hours: 4,
    description:
      "Setting up Drizzle ORM with the database schema and connecting it to the application + Create schema and migrations",
  },
  {
    title: "CI/CD",
    href: "#ci-cd",
    hours: 5,
    description:
      "Setting up GitHub Actions for continuous integration and deployment to Vercel with environment variables and tests",
  },
];

export function Navbar() {
  return (
    <NavigationMenu>

      {/* Getting Started */}
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid gap-3 p-4 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
              <li className="row-span-3">
                <NavigationMenuLink asChild>
                  <a
                    className="flex size-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md"
                    href="/"
                  >
                    <div className="mb-2 mt-4 text-lg font-medium">
                      <Rocket /> Start Now
                    </div>
                    <p className="text-sm leading-tight text-muted-foreground">
                      Buy the template and start building your app today.
                    </p>
                  </a>
                </NavigationMenuLink>
              </li>
              <ListItem href="#download" title="Download">
                Download the template with one click
              </ListItem>
              <ListItem href="#documentation" title="Installation">
                Follow documentation step by step
              </ListItem>
              <ListItem href="#deploy" title="Deploy">
                Deploy the app on Vercel for example
              </ListItem>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {/* Saved time */}
        <NavigationMenuItem>
          <NavigationMenuTrigger>Saved time</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] ">
              {saveTime.map((st, index) => (
                <ListItem
                  key={index}
                  title={st.title}
                  hours={st.hours}
                  href={st.href}
                >
                  {st.description}
                </ListItem>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {/* Pricing */}
        <NavigationMenuItem>
          <Link href="#pricing">
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
              Pricing
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>

        {/* Documentation */}
        <NavigationMenuItem>
          <Link href="#documentation">
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
              Documentation
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}

type ListItemProps = React.ComponentPropsWithoutRef<"a"> & {
  title: string;
  hours?: number;
};

const ListItem = React.forwardRef<React.ElementRef<"a">, ListItemProps>(
  ({ className, title, hours, children, ...props }, ref) => {
    return (
      <li>
        <NavigationMenuLink asChild>
          <a
            ref={ref}
            className={cn(
              "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
              className,
            )}
            {...props}
          >
            <div className="text-sm font-medium leading-none">{title}</div>
            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
              {children}
            </p>
            {hours && (
              <Badge>
                + {hours} {hours > 1 ? "hours" : "hour"}
              </Badge>
            )}
          </a>
        </NavigationMenuLink>
      </li>
    );
  },
);
ListItem.displayName = "ListItem";
