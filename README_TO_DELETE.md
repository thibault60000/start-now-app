https://shadcn-ui-sidebar.salimi.my/dashboard

https://startup-template-sage.vercel.app/

https://shadcn-landing-page-livid.vercel.app/

https://shipfa.st/

TODO download.js dans /pages/api
// pages/api/download.js
import fs from 'fs';
import path from 'path';

export default function handler(req, res) {
// Vérifiez si l'utilisateur est authentifié
// Par exemple, vérifiez un token dans les en-têtes de la requête
const isAuthenticated = true; // Remplacez par votre logique d'authentification

if (!isAuthenticated) {
return res.status(403).json({ message: 'Forbidden' });
}

const filePath = path.resolve('./private', 'example.zip');
const fileBuffer = fs.readFileSync(filePath);

res.setHeader('Content-Disposition', 'attachment; filename="example.zip"');
res.setHeader('Content-Type', 'application/zip');
res.status(200).send(fileBuffer);
}

voici le bouton

// pages/index.js
import React from 'react';

const Home = () => {
const handleDownload = async () => {
try {
const response = await fetch('/api/download', {
method: 'GET',
headers: {
'Authorization': 'Bearer YOUR_AUTH_TOKEN', // Ajouter des en-têtes si nécessaire
},
});

      if (response.status === 200) {
        const blob = await response.blob();
        const link = document.createElement('a');
        link.href = window.URL.createObjectURL(blob);
        link.setAttribute('download', 'example.zip');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else {
        console.error('Échec du téléchargement');
      }
    } catch (error) {
      console.error('Erreur lors du téléchargement', error);
    }

};

return (

<div>
<h1>Télécharger le fichier ZIP</h1>
<button onClick={handleDownload}>Télécharger</button>
</div>
);
};

export default Home;

et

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
