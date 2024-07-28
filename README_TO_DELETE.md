https://shadcn-ui-sidebar.salimi.my/dashboard

https://startup-template-sage.vercel.app/

https://shadcn-landing-page-livid.vercel.app/

https://shipfa.st/

## Prerequisites

### 4. Set Up the Database

Run the following command to set up the database:

```bash
pnpm db:push
```

With Drizzle ORM, you can access the database with [Drizzle Studio](https://orm.drizzle.team/drizzle-studio/overview). Run the following command to open Drizzle Studio:

```bash
pnpm db:studio
```

Go to https://local.drizzle.studio/ to access the database.

### 5. Run the Development Server

Start the development server:

```bash
pnpm dev
```

That's all, you're ready to go!

## How to set up Webhooks

**This is a required step.**

For your app to receive data from Lemon Squeezy, you need to set up webhooks in your Lemon Squeezy store at [Settings > Webhooks](https://app.lemonsqueezy.com/settings/webhooks).

**In the app we have provided an action (Setup webhook button) that demonstrates how you can create a webhook on Lemon Squeezy using the Lemon Squeezy SDK.**

When you create a webhook, you should check at least these two events:

- `subscription_created`
- `subscription_updated`

This app demo only processes these two events, but they are enough to get a subscription system in place. You could, for example, extend the app to handle successful payment events to list invoices in your subscription system (by subscribing to `subscription_payment_success`).

The webhook endpoint in your app is `/api/webhook`, which means if you are manually setting up the webhook, you need to append `/api/webook` to your webhook URL on Lemon Squeezy. For example, `https://your-app-url.com/api/webhook`

The server action for creating a webhook via SDK will do that automatically for you.

In the webhook form you need to add a signing secret. Add the same value you use in the form in the `LEMONSQUEEZY_WEBHOOK_SECRET` environment variable.

## Production

There are a few things to update in your code to go live.

You need to turn off the **Test mode** in your Lemon Squeezy store and add a new live mode API key. Add this API key as an environment variable in your live server, using the same name `LEMONSQUEEZY_API_KEY`. Your store ID remains the same in both test and live mode, so add that to your server environment variables, as you did for your development site.

You also need to create a new webhook in your live store. Make sure you add the signing secret into the `LEMONSQUEEZY_WEBHOOK_SECRET` variable on your server.
