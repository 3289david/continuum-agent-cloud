# Security Policy

## Supported versions

| Version | Supported |
|---|---|
| main | Yes |

## Reporting a vulnerability

Please do not report security vulnerabilities through public GitHub issues.

Email security issues to: **security@continuum.app**

Include:
- Description of the vulnerability
- Steps to reproduce
- Potential impact
- Any suggested fix

You will receive a response within 48 hours. We ask that you give us reasonable time to address the issue before any public disclosure.

## Scope

In scope:
- Authentication and session handling
- API endpoint authorization
- Injection vulnerabilities (SQL, command, SSRF)
- Sensitive data exposure (API keys, user data)
- Polar.sh webhook signature bypass

Out of scope:
- Issues requiring physical access to the server
- Denial of service attacks
- Social engineering

## Security practices

- OpenRouter API keys are server-side only and never exposed to clients
- Polar.sh webhook payloads are verified with HMAC-SHA256 before processing
- SQLite database is stored in a Docker volume with restricted permissions
- SSH credentials for VPS agents are stored encrypted and never logged
- All user passwords are hashed before storage
