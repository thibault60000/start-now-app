"use client";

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
            {/* Download Button */}
            <Button
              className="w-fit"
              onClick={() => {
                const link = document.createElement("a");
                link.href = "/test.zip";
                link.setAttribute("download", "test.zip");
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
              }}
            >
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
              Copy/past <code>.env.example</code> and rename it{" "}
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
                  - Create account on{" "}
                  <a href="https://app.lemonsqueezy.com/register">
                    LemonSqueezy
                  </a>
                </p>
                <p>
                  - Make sure you're in <strong> Test mode </strong> on the
                  dashboard next your register
                </p>
                <p>
                  - Create API Key on <strong>Settings &#x3009; API</strong> on{" "}
                  <a href="https://app.lemonsqueezy.com/settings/api">
                    LemonSqueezy Settings
                  </a>
                </p>
                <p>
                  - Copy the key and paste it into <code>.env</code> file where
                  it says <code>LEMONSQUEEZY_API_KEY</code>
                </p>
                <p>
                  - Create a Store and copy/past{" "}
                  <code>LEMONSQUEEZY_STORE_ID</code> on{" "}
                  <code>Settings &#x3009; Stores</code>{" "}
                  <a href="https://app.lemonsqueezy.com/settings/stores">
                    here
                  </a>
                </p>
                <p>
                  - Finaly, generate a random webhook secret in{" "}
                  <code>LEMONSQUEEZY_WEBHOOK_SECRET</code> for example with
                  <a href="https://randomkeygen.com/"> this tool </a>.
                </p>
                <p>
                  <em>
                    A webhook secret is a security key that ensures data
                    received from a webhook is genuine and unaltered,
                    safeguarding against unauthorized access. we'll talk more
                    about this key later
                  </em>
                </p>
              </li>

              {/* Configure WebHook */}
              <li>
                For <strong> Webhook </strong> with <strong> Ngrok</strong>
                <p>
                  On Local, you need to be able to receive webhook events from
                  LemonSqueezy to update database for a new payment,
                  subscription, or an update.
                </p>
                <p>
                  Which means you need to create a accessible URL for the
                  development project.
                </p>
                <p>
                  A good way to set up this URL is using
                  <a href="https://ngrok.com/"> Ngrok </a>
                </p>
                <p>- Create your account </p>
                <p>- You can download the client for your OS</p>
                <p>
                  - Command to deploy your app online with{" "}
                  <strong>ephemeral domain</strong> is
                  <code>
                    <pre> ngrok http http://localhost:8080 </pre>
                  </code>
                </p>
                <p>
                  - But you can deploy your app on a static domain on your
                  <a href="https://dashboard.ngrok.com/get-started/setup/windows">
                    Setup & Installation
                  </a>{" "}
                  block on your account on{" "}
                  <code> Connect &#x3009; Deploy your app online </code> for
                  example with this line for me :
                </p>
                <code>
                  <pre>
                    ngrok http --domain=presumably-steady-grizzly.ngrok-free.app
                    80
                  </pre>
                </code>
                <p>
                  The easiest way is to use the <code>pnpm ngrok</code>
                  shortcut which is present on package.json
                </p>
                <p>
                  You can check your app is running on <code>Endpoint</code>{" "}
                  section{" "}
                  <a href="https://dashboard.ngrok.com/cloud-edge/endpoints">
                    here
                  </a>
                </p>
              </li>

              {/* Neon Tech */}
              <li>
                For <strong> Neon Database</strong>
                <p>
                  - Create account on{" "}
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
                  and copy/past the string on <code>connection string</code>{" "}
                  block. It must begin by <code>postgresql://neondb</code>
                </p>
              </li>

              {/* Authentication */}
              <li>
                For <strong> Authentication </strong>
                <p>
                  Authentication is managed by{" "}
                  <a href="https://authjs.dev/getting-started/installation">
                    Auth.JS
                  </a>
                </p>
                <p>
                  For the moment, this boilerplate accept 3 providers: Google,
                  Github & Facebook
                </p>
                <p>
                  Soon, magic link will be added for signin on the application
                </p>
                <p>
                  - First, you need to generate a random secret key for{" "}
                  <code>AUTH_SECRET</code> in your <code>.env</code> file. On
                  Linux/MacOS you can use <code>openssl rand -hex 32</code>. On
                  windows, use
                  <a href="https://generate-secret.now.sh/3">this tool</a>
                </p>
                <p>
                  - Then, you need to provide the URL of your app in{" "}
                  <code>AUTH_URL</code> on your <code> .env </code> file. For
                  you localhost, set
                </p>
                <code>
                  <pre>http://localhost:3000/api/auth</pre>
                </code>
                <p>
                  Finally, you need to add the <code> NEXT_PUBLIC_APP_URL</code>{" "}
                  on your <code>.env</code> file. Here, it's
                  <code>
                    <pre>http://localhost:30000</pre>
                  </code>
                  on local development
                </p>
                <p> The next step is to setup your providers</p>
                <p>
                  If you want to disable a provider, remove the associated lines
                  on <code>.env</code> file and remove occurences on{" "}
                  <code>src/auth.ts</code> file and buttons on{" "}
                  <code>src\components\auth\auth-drawer.tsx</code> file
                </p>
                <p>For each provider, the principle is often the same :</p>
                <p>
                  create an application, and get an ID and a SECRET. The
                  complexity depends on the documentation and interfaces of each
                  service. This is a little out of the scope of this
                  documentation. You may have to dig a little deeper if the
                  documentation isn't clear.
                </p>
              </li>

              {/* Github */}
              <li>
                <strong> Github </strong> Provider
                <p>
                  Documentation is{" "}
                  <a href="https://authjs.dev/getting-started/providers/github">
                    here
                  </a>
                </p>
                <p> You need to setup the variables : </p>
                <code>
                  <pre>AUTH_GITHUB_ID</pre>
                  <pre>AUTH_GITHUB_SECRET</pre>
                </code>
                <p>
                  By following{" "}
                  <a href="https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/creating-an-oauth-app">
                    this steps on Github documentation
                  </a>
                </p>
              </li>

              {/* Google */}
              <li>
                <strong> Google </strong> Provider
                <p>
                  Documentation is{" "}
                  <a href="https://authjs.dev/getting-started/providers/google">
                    here
                  </a>
                </p>
                <p> You need to setup the variables : </p>
                <code>
                  <pre>AUTH_GOOGLE_ID</pre>
                  <pre>AUTH_GOOGLE_SECRET</pre>
                </code>
                <p>
                  By following{" "}
                  <a href="https://developers.google.com/identity/protocols/oauth2?hl=fr">
                    this steps on Github documentation
                  </a>
                </p>
              </li>

              {/* Facebook */}
              <li>
                <strong> Facebook </strong> Provider
                <p>
                  Documentation is{" "}
                  <a href="https://authjs.dev/getting-started/providers/facebook">
                    here
                  </a>
                </p>
                <p> You need to setup the variables : </p>
                <code>
                  <pre>AUTH_FACEBOOK_ID</pre>
                  <pre>AUTH_FACEBOOK_SECRET</pre>
                </code>
                <p>
                  By following{" "}
                  <a href="https://developers.facebook.com/docs/facebook-login/guides/advanced/manual-flow">
                    this steps on Github documentation
                  </a>
                </p>
              </li>

              {/* Percy */}
              <li>
                For <strong> Percy </strong>
                <p>
                  {" "}
                  - First, you need to create an account on Percy by
                  BrowserStack
                </p>
                <p> - And create a new project </p>
                <p>
                  {" "}
                  - Go to <code> Project Setting</code> and copy/past{" "}
                  <code> project key</code> on <code>.env</code> file for the
                  key <code>PERCY_TOKEN </code>
                </p>
                <p>
                  {" "}
                  This system is to use Percy on a Github Action with{" "}
                  <code>.yaml</code> file but you can use the native integration
                  on the <strong>Percy.io</strong> website linked to your github
                  account{" "}
                </p>
              </li>

              {/* Sentry TODO */}
              <li>
                For <strong> Sentry </strong>{" "}
                <p>
                  {" "}
                  - Create account on <a href="https://sentry.io/">Sentry.io</a>
                </p>
                <p>
                  {" "}
                  - Create a new project based on <code>
                    NextJS
                  </code> template{" "}
                </p>
                <p>
                  {" "}
                  - Go to <code> Client Keys </code> on your project settings
                  and copy/past the DSN Key on <code>SENTRY_DSN</code> variable{" "}
                </p>
                <p>
                  {" "}
                  - Go to your <code> Project Setting</code> on{" "}
                  <code> General Settings </code> and copy/past your{" "}
                  <code> Project Name </code> as{" "}
                  <code> SENTRY_PROJECT_NAME </code>{" "}
                </p>
                <p>
                  {" "}
                  - And copy/past your <code>Organization Name</code> on{" "}
                  <code>SENTRY_ORG_NAME</code> variable
                </p>
                <p>
                  {" "}
                  - Finally copy/past your{" "}
                  <code> Organization Auth Token </code> on your{" "}
                  <code> Organization Settings</code> or simply copy/past from
                  new project screen on <code>SENTRY_AUTH_TOKEN</code>
                </p>
                <p>
                  {" "}
                  All variables are used on <code>sentry.*.config.ts</code>{" "}
                  files and <code> next.config.mjs</code> file (and{" "}
                  <code>CI.yml</code>)
                </p>
              </li>

              {/* Checkly TODO */}
              <li>
                For <strong> Checkly </strong>{" "}
                <p> And for the last env variables</p>
                <p>
                  {" "}
                  - Create account on{" "}
                  <a href="https://www.checklyhq.com/">Checkly</a>
                </p>
                <p>
                  {" "}
                  - Set the <code>CHECKY_EMAIL_ADDRESS</code> with your own
                  email filled on Checkly
                </p>
                <p>
                  {" "}
                  - Go to your <code>
                    {" "}
                    User Settings &#x3009; API Keys{" "}
                  </code>{" "}
                  and create a new API key with a name of your choice and set it
                  to <code>CHECKY_API_KEY</code>
                </p>
                <p>
                  {" "}
                  - Finally, on the same page, copy/past with the icon button
                  your <code>Account ID </code> to variable{" "}
                  <code> CHECKLY_ACCOUNT_ID</code>
                </p>
              </li>
            </ol>
          </dd>

          {/* 4. Files Tree */}
          <dt>
            <h2>4. Files Tree</h2>
          </dt>
          <dd></dd>
        </Suspense>
      </dl>
    </DashboardContent>
  );
}
