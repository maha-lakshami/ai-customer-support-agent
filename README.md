# AI Customer Support Agent

## Overview

This project is an AI-powered Customer Support Agent built with Next.js.

The agent processes e-commerce refund requests by validating customer data against a predefined refund policy and generating approval or rejection decisions with reasoning logs.

## Features

* CRM database with 15 customer profiles
* Refund policy validation
* AI refund decision engine
* Agent reasoning logs
* Refund approval and rejection workflows
* Admin dashboard
* REST API endpoints
* Real-time refund tracking

## Tech Stack

* Next.js
* React
* TypeScript
* Tailwind CSS

## Project Structure

* CRM Customer Database
* Refund Policy Engine
* Agent Backend
* Dashboard API
* Admin Dashboard
* Refund Request Interface

## Refund Rules

* Product must be delivered
* Product must not be used
* Digital subscriptions are not refundable
* Valid Order ID required
* Order must exist in CRM

## API Endpoints

### POST /api/refund

Processes a refund request.

### GET /api/dashboard

Returns refund logs and dashboard data.

## Running Locally

```bash
npm install
npm run dev
```

Open:

http://localhost:3000

## Agent Architecture

This project uses a raw function-calling architecture.

Workflow:

1. Receive refund request
2. Search CRM database
3. Apply refund policy checks
4. Generate reasoning logs
5. Return approval or rejection result

## Author

Mahalakshmi R K

