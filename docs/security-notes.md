# Security Notes

## Secret Management

The following secrets are used in this project:

- FoxESS API Key
- Telegram Bot Token
- Telegram Chat ID

Secrets are never committed into GitHub repositories.

Secrets are stored securely using Pipedream environment variables.

## FoxESS API Authentication Notes

The FoxESS API requires:

- API token authentication
- MD5 signature generation
- Timestamp-based request signing

The signature format required by FoxESS:

```text
path\r\ntoken\r\ntimestamp
```

The generated string is hashed using MD5.

Example API endpoint used:

```text
/op/v0/device/real/query
```

## Lessons Learned

During development:
- Initial API requests failed due to incorrect signature formatting
- FoxESS requires literal `\r\n` formatting in the signature string
- Proper timestamp formatting and hashing were required for successful authentication

This project demonstrates:
- API authentication debugging
- secure secret management
- cloud workflow automation
- JSON response parsing
- threshold-based alerting
