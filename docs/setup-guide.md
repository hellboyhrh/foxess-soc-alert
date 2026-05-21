# Setup Guide

## Step 1: Create FoxESS API Key

The FoxESS Cloud API key was generated from the FoxESS web portal.

Path used:

```text
FoxESS Cloud Portal → User/Profile → API Management → Generate API Key


## Step 2: Create Telegram Bot

A Telegram bot was created using BotFather.

The bot will be used to send battery SOC alert messages from the Pipedream workflow.

The following Telegram values were collected:

- Telegram bot token
- Telegram chat ID

These values are treated as secrets and are not stored in the repository.

They will be added to Pipedream as environment variables.


## Step 3: Configure Pipedream Workflow

A scheduled workflow was created in Pipedream.

Workflow configuration:
- Trigger type: Scheduled Interval
- Frequency: Every 5 minutes
- Runtime: Node.js

Environment variables configured:
- FOXESS_API_KEY
- TELEGRAM_BOT_TOKEN
- TELEGRAM_CHAT_ID
- BATTERY_SOC_THRESHOLD

## Step 4: Test Telegram Notifications

A Node.js workflow step was created to send Telegram notifications using the Telegram Bot API.

The workflow was successfully tested and confirmed operational.

Notification example:

```text
✅ FoxESS SOC Alert workflow test successful
```

## Step 5: Add FoxESS Device Serial Number

The FoxESS device serial number was collected from the FoxESS Cloud portal.

This value identifies which inverter/device the API should query.

The device serial number is stored as a Pipedream environment variable:

```text
FOXESS_DEVICE_SN

## Step 6: Add Alert State Management

A Pipedream Data Store was added to prevent repeated Telegram alerts.

Data store name:

```text
foxess_soc_alert_state