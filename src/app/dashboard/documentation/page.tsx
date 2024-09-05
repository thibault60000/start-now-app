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
      <dl id="documentation" className="flex flex-col gap-2">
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
                </p>
                <code>
                  <pre> ngrok http http://localhost:8080 </pre>
                </code>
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
                  windows, use{" "}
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
                </p>
                <code>
                  <pre>http://localhost:30000</pre>
                </code>
                <p> on local development</p>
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

          {/* 4. Database */}
          <dt>
            <h2>4. Set up the database</h2>
          </dt>

          <dd>
            <p>Use Drizzle ORM to set up your database</p>
            <code>
              <pre>drizzle-kit generate</pre>
            </code>
            <p>And execute your migrations </p>
            <code>
              <pre>drizzle-kit push</pre>
            </code>
            <p>
              {" "}
              To <strong> inspect </strong> your database with a beautiful tool,
              use{" "}
            </p>
            <code>
              <pre>drizzle-kit studio</pre>
            </code>
            <p>
              {" "}
              This command execute your Drizzle Studio app running on{" "}
              <code>https://local.drizzle.studio</code>{" "}
            </p>

            <p> These command are written in the package.json scripts with </p>
            <code>
              <pre>pnpm db:generate</pre>
              <pre>pnpm db:push</pre>
              <pre>pnpm db:studio</pre>
            </code>
          </dd>

          {/* 5. Start application */}
          <dt>
            <h2>5. Start application</h2>
          </dt>

          <dd>
            <p> Now, start your application with </p>
            <code>
              <pre>pnpm dev</pre>
            </code>
            <p>
              {" "}
              And access it on <code> localhost:3000 </code>
            </p>
          </dd>

          {/* 6. Spotlight for debug */}
          <dt>
            <h2>6. Spotlight for debug </h2>
          </dt>
          <dd>
            <p>
              On production, application use Sentry for Client side, Server Side
              and on the Edge part, but on localhost, you can debug your
              application with
              <strong> Spotlight</strong> debug tool automatically start with{" "}
              <code> pnpm dev </code> command that used{" "}
              <code> concurrently </code> library to start{" "}
              <strong> Spotlight </strong> and <strong> NextJS server </strong>{" "}
              in parallel
            </p>
            <p>
              {" "}
              If you don't want to run <code> Spotlight </code>, simply use{" "}
              <code> pnpm dev:next </code>
            </p>
          </dd>

          {/* 7 . Tests */}

          <dt>
            <h2>7. Run tests</h2>
          </dt>
          <dd>
            <p>
              {" "}
              There are <strong> 3 types of test </strong>
            </p>
            <p>
              {" "}
              - <code> E2E </code>: End to end tests with{" "}
              <code>Playwright & Percy</code>
            </p>
            <p>
              {" "}
              - <code> Unit tests </code> with <code> Jest </code>
            </p>
            <p>
              {" "}
              - <code> Health tests </code> with <code> Checkly </code>
            </p>

            <p className="my-0.5">
              {" "}
              All tests are started on the CI with the{" "}
              <code> .github/workflows/CI.yml file </code> and{" "}
              <code> .github/workflows/checky.yml </code> file
            </p>

            <p>
              {" "}
              - To run the <code> Unit tests </code> :
            </p>
            <code>
              <pre>pnpm test</pre>
            </code>

            <p>
              - To run the <code> E2E tests </code> :
            </p>
            <code>
              <pre>pnpm test:e2e</pre>
            </code>
            <p>
              Use <code>--ui</code> to open the Playwright interface during
              tests
            </p>
          </dd>

          {/* 7. Commit */}
          <dt>
            <h2>7. Commit </h2>
          </dt>
          <dd>
            <p>
              {" "}
              Before commit your changes, use the <code> prettier </code>{" "}
              command to format your files{" "}
            </p>
            <code>
              <pre>pnpm format</pre>
              <pre>pnpm format:fix # to automatically fix issues</pre>
            </code>
            <p>
              Next, you can use <code> eslint </code> to check your linting with
              :{" "}
            </p>
            <code>
              <pre>pnpm lint</pre>
            </code>
            <p> If your good is ready to push, stage your changes :</p>
            <code>
              <pre>git add .</pre>
            </code>
            <p>
              {" "}
              And use <strong> Commitizen </strong> to create a beautiful and
              controlled commit{" "}
            </p>
            <code>
              <pre>pnpm commit</pre>
              <p> And follow the step on your terminal</p>
            </code>
            <p> Then , push your files</p>
          </dd>

          {/* 8. Import UI Component */}
          <dt>
            <h2>8. Import UI Component </h2>
          </dt>
          <dd>
            <p>
              {" "}
              This boilerplate use <code> TailwindCSS </code> to write CSS with{" "}
              <strong> classes </strong>
            </p>
            <p>
              To facilitate the development of your project, we use one of the
              best-known libraries of the moment, <code>Shadcn/UI</code> which
              uses tailwind and provides most of the essential components for
              your project to gain in speed.
            </p>
            <p>
              To improve tailwind's ease of use in a react application, we used{" "}
              <code> clsx </code> to manage multiple classes on a same{" "}
              <code> class </code> attribute and{" "}
              <code> class-variance-authority </code> to manage you CSS with
              TypeScript to have a full control over your StyleSheet output.{" "}
            </p>
            <p>
              {" "}
              Finally we used <code> tailwind-merge </code> to merge{" "}
              <code> TailwindCSS </code> classes without conflict on class
              priorities{" "}
            </p>
            <ol>
              {/* Shadcn UI */}
              <li>
                <p>
                  {" "}
                  For <strong> Shacdn UI</strong>
                </p>
                <p>
                  {" "}
                  All components from <strong>Shadcn/UI </strong>{" "}
                  <a href="https://ui.shadcn.com/docs"> can be found here </a>
                </p>
                <p>
                  {" "}
                  Shadcn/UI is based on <strong> @radix-ui </strong> (some of
                  whose imports you will find in your project)
                </p>
                <p>
                  {" "}
                  To import a component like <strong> Button </strong>, follow{" "}
                  <a href="https://ui.shadcn.com/docs/components/button">
                    its documentation
                  </a>{" "}
                </p>
                <p>
                  {" "}
                  It works the same way every time. You use a command like{" "}
                </p>
                <code>
                  <pre>npx shadcn-ui@latest add button</pre>
                </code>
                <p>
                  This command installs the component in the{" "}
                  <code> /src/components/ui </code> folder, which is
                  automatically excluded from the various formatting/linting
                  tools so as not to interfere with your code.
                </p>

                <p>Now, Simply import the component into your file with </p>
                <code>
                  <pre>
                    import &#123; Button &#125; from "@/components/ui/button";
                  </pre>
                </code>

                <p>
                  {" "}
                  Shadc/ui use <code> Sonner </code> toast system, so this
                  library is imported into the project{" "}
                </p>
              </li>

              {/* Magic UI */}
              <li>
                <p>
                  {" "}
                  <strong>Magic UI</strong> works in the same way as Shadcn on
                  its use{" "}
                </p>
                <p>
                  It's the perfect companion with <strong> Shadcn/ui </strong>{" "}
                  to use top-quality components
                </p>
                <p>
                  You can find documentation for React{" "}
                  <a href="https://magicui.design/docs/installation/react">
                    {" "}
                    here{" "}
                  </a>
                </p>
                <p>
                  To use a component like <code>Magic Card </code>, simply use{" "}
                </p>
                <code>
                  <pre>npx magicui-cli add magic-card</pre>
                </code>
                <p>
                  {" "}
                  These command create a component on the{" "}
                  <code> /src/components/magicui</code> folder like for
                  shadcn/ui
                </p>
                <p> And you can import your component with </p>
                <code>
                  <pre>
                    import &#123; Magic Card &#125; from
                    "@/components/magicui/magic-card";
                  </pre>
                </code>
                <p>
                  {" "}
                  Magic UI use <strong> Framer motion </strong> for some
                  animations, so this library is imported into the project
                </p>
              </li>

              {/* Icons */}
              <li>
                <p>
                  The last point is for icons with{" "}
                  <strong>Lucide React </strong>
                </p>
                <p>It's a library used on Shadcn/ui and Magic UI natively. </p>
                <p>
                  This library offers fewer icons than FontAwesome, for example,
                  but its implementation is very simple and ultra-fast. And the
                  list of icons covers most of the typical use cases when you
                  start a project
                </p>
                <p>
                  {" "}
                  The advantage is that the library is lightweight. You import
                  only the icons you use. And you can easily modify color, size,
                  thickness and other characteristics.{" "}
                </p>
                <p>
                  You can find the documentation{" "}
                  <a href="https://lucide.dev/guide/packages/lucide-react">
                    {" "}
                    here{" "}
                  </a>
                </p>
                <p>
                  {" "}
                  And the{" "}
                  <a href="https://lucide.dev/icons/">
                    list of all icons here
                  </a>{" "}
                  (~1500)
                </p>
              </li>
            </ol>
          </dd>

          {/* 9. Deploy on production */}
          <dt>
            <h2>9. Deploy on production </h2>
          </dt>
          <dd>
            <p>
              {" "}
              The easiest way to deploy your application is to use{" "}
              <a href="https://vercel.com/"> Vercel </a>
            </p>
            <p>
              {" "}
              - Create an account (The best way is to connect with Github
              directly. Otherwise, you'll need to link your account after
              registration.)
            </p>
            <p>
              {" "}
              - Add a new project with the <code> Add New ...</code> button{" "}
            </p>
            <p>
              {" "}
              - Select <code> Project </code> and choose your Github repository{" "}
            </p>
            <p>
              {" "}
              - Your application will automatically be recognized as NextJS. If
              this is not the case, specify it. Then wait for your application
              to be built and deployed.{" "}
            </p>
            <p>
              - Your application won't work at the moment. You need to go to
              your project settings and then to{" "}
              <code>Environment Variables</code>. You'll need to fill in all
              your variables. You don't need to copy/paste your variables one by
              one. Simply copy the contents of your .env file and paste it into
              the first possible environment variable, which will automatically
              create all the variables.
            </p>
            <p>
              {" "}
              It's best to have a production version and a development version
              for each key. (This is mandatory for LemonSqueezy, for example).
            </p>
            <ul>
              <li>
                {" "}
                The <code> NEXT_PUBLIC_APP_URL</code> need to be your Vercel
                domain (generated automatically with a dub name if you don't
                have a domain)
              </li>
              <li>
                <code>AUTH_URL</code> need to be the same as{" "}
                <code> NEXT_PUBLIC_APP_URL </code> with <code>/api/auth </code>{" "}
                suffix
              </li>
            </ul>
          </dd>
        </Suspense>
      </dl>
    </DashboardContent>
  );
}
