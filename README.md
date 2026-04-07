# n8n AI Automations Dashboard

A React-based UI for managing and triggering AI-powered workflows via n8n webhooks. This application displays workflow cards that allow users to interact with automated jobs and news fetching processes.

## Features

 - Display workflow cards with details like name, description, schedule, and webhook integration
- Support for multiple workflows (e.g., Jobs Workflow using Apify, News Workflow)
- Clean, responsive UI built with React and TypeScript

### Workflow outputs

- Job records are saved to Google Sheets in Google Drive
- Job summary emails are sent through Gmail from the n8n workflow

## Workflow Architecture

The following diagram illustrates the reference workflow used for fetching LinkedIn job data.

![n8n Workflow](public/workflow.png)

### Web output
![Web Output](public/web.png)
> Example showing how the workflow is triggered and the response returned.

### Mail output
![Mail Output](public/mail.png)
> After execution, the workflow sends an email containing the processed job data.


## Getting Started

1. Create a `.env` file in the project root and set the webhook URLs:

   ```env
   VITE_WEBHOOK_URL1=https://your-domain.com/webhook-endpoint1
   VITE_WEBHOOK_URL2=https://your-domain.com/webhook-endpoint2
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Run the development server:

   ```bash
   npm run dev
   ```

4. Open the URL printed by Vite (usually http://localhost:5173) in your browser.

## Building for Production

```bash
npm run build
npm run preview
```

## Project Structure

- `src/` – Application source code, including components and main App
  - `App.tsx` – Main application component with workflow cards
  - `WorkflowCard.tsx` – Component for displaying individual workflow information
  - `components/ui/` – Reusable UI components (Badge, Button, Card)
- `public/` – Static assets and referenced images
- `vite.config.ts` – Vite configuration

## Technologies

- **Vite** – Build tool and development server
- **React** – UI library
- **TypeScript** – Type-safe JavaScript
- **Lucide React** – Icon library
- **Tailwind CSS** – Utility-first CSS framework (inferred from styling)
