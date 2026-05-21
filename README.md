# FoxESS Battery SOC Alert System

A cloud-based battery monitoring and notification system built using the FoxESS Cloud API, Pipedream automation, and Telegram notifications.

## Project Overview

This project monitors the battery State of Charge (SOC) from a FoxESS solar and battery system and automatically sends a Telegram notification when the battery reaches a configured threshold.

The goal of this project is to:

- Monitor battery SOC using the FoxESS API
- Trigger automated alerts when SOC drops below 20%
- Learn API integrations and cloud automation workflows
- Practice secure handling of API keys and secrets
- Build a portfolio-ready automation project

## Current Progress

Successfully completed:

- Pipedream workflow creation
- Scheduled automation trigger
- Telegram Bot integration
- Secure environment variable configuration
- End-to-end Telegram notification testing

The workflow successfully sends Telegram notifications from Pipedream using secure environment variables.

## FoxESS API Integration Completed

Successfully implemented:

- FoxESS API authentication
- MD5 request signing
- Real-time inverter querying
- Battery SOC extraction
- Automated Telegram alerting
- Threshold-based notification logic

The workflow now:
1. Runs every 5 minutes
2. Queries the FoxESS Cloud API
3. Retrieves battery SOC
4. Compares SOC against threshold
5. Sends Telegram alerts when SOC falls below 20%

## Technologies Used

- FoxESS Cloud API
- Pipedream
- Telegram Bot API
- JavaScript
- GitHub

## Planned Features

- SOC alert notifications
- Telegram integration
- API authentication handling
- Secure secret management
- Error handling and logging
- Future support for:
  - battery full alerts
  - export monitoring
  - grid import detection

## Project Structure

```text
foxess-soc-alert/
├── docs/
├── screenshots/
├── src/
├── README.md
└── .gitignore
```

## Author

Harsha Samarasingha