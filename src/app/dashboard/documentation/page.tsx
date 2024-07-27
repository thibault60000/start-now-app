import { Suspense } from "react";
import { Download } from "lucide-react";
import { DashboardContent } from "@/components/dashboard/content";
import { CardSkeleton } from "@/components/dashboard/skeletons/card";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

export default function SubscriptionPage() {
  return (
    <DashboardContent
      title="Documentation"
      subtitle="All explanations to understand your boilerplate to create your perfect project"
    >
      <dl className="flex flex-col gap-2">
        <Suspense fallback={<CardSkeleton className="h-[106px]" />}>
          {/* 1. Download */}
          <dt>
            <h2>1. Download</h2>
          </dt>

          <dd className="flex w-fit flex-col gap-1">
            Your need to download your boilerplate here
            <Button className="w-fit">
              <Download className="mr-2" /> Download
            </Button>
          </dd>

          {/* 2. Dependencies */}
          <dt>
            <h2>2. Install dependencies</h2>
          </dt>

          <dd>
            <p> Move to your project previously downloaded</p>
            <code>
              <pre>cd /project</pre>
              <pre>yarn # or pnpm</pre>
            </code>
          </dd>

          {/* 3. Env var  */}
          <dt>
            <h2>3. Environment variables</h2>
          </dt>
          <dd>
            <p>
              Copy/past <code>.env.example</code> and rename it
              <code>.env</code>
            </p>
            <p>
              Now, you need to register on multiple websites to configure your
              environment
            </p>

            <ol>
              {/* LemonSqueezy */}
              <li>
                For <strong>Lemon Squeezy </strong>
                <p>
                  - Create account on
                  <a href="https://app.lemonsqueezy.com/register">
                    LemonSqueezy
                  </a>
                </p>
                <p>
                  - Make sure you're in <strong> Test mode </strong> on the
                  dashboard next your register
                </p>
                <p>
                  - Create API Key on <strong>
                    Settings &#x3009; API
                  </strong> on
                  <a href="https://app.lemonsqueezy.com/settings/api">
                    LemonSqueezy Settings
                  </a>
                </p>
                <p>
                  - Copy the key and paste it into <code>.env</code> file where
                  it says <code>LEMONSQUEEZY_API_KEY</code>
                </p>
                <p>
                  - Create a Store and copy/past
                  <code>LEMONSQUEEZY_STORE_ID</code> on Settings &#x3009; Stores
                  <a href="https://app.lemonsqueezy.com/settings/stores">
                    here </a>
                </p>
                <p>
                  - Finaly, generate a random webhook secret in
                  <code>LEMONSQUEEZY_WEBHOOK_SECRET</code> for example with
                  <a href="https://randomkeygen.com/"> this tool </a>.
                </p>
                <p>
                  <em>
                    A webhook secret is a security key that ensures data
                    receveid from a webhook is genuine and unaltered,
                    safeguarding against unauthorized access. we'll talk more
                    about this key later
                  </em>
                </p>
              </li>

              {/* Neon Tech */}
              <li>
                For <strong> Neon Database</strong>
                <p>
                  - Create account on
                  <a href="https://neon.tech/"> Neon Tech </a> and create your
                  first <strong> Postgres</strong> database
                </p>
                <p>
                  - You can find the link to the documentation
                  <a href="https://neon.tech/docs/connect/connect-from-any-app">
                    here
                  </a>
                </p>
                <p>
                  - To found your Database URL, go to your dashboard
                  <code>
                    https://console.neon.tech/app/projects/yourProject
                  </code>
                  and copy/past the string on <strong>
                    connection string
                  </strong>
                  block. It must begin by <code> postgresql://neondb </code>
                </p>
              </li>
            </ol>
          </dd>
        </Suspense>
      </dl>
    </DashboardContent>
  );
}
