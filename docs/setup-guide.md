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