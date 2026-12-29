# Lab 15: Security

## Task 1: token expiry
JWT_EXPIRES=2m in api/.env. Log in, wait over 2 minutes, then add a product: the API returns 401. Log in again and it works.

## Task 2: helmet headers (confirm in DevTools > Network)
| Header | Protects against |
|---|---|
| Content-Security-Policy | Loading scripts from untrusted sources (limits XSS) |
| X-Content-Type-Options | MIME type sniffing |
| X-Frame-Options | Clickjacking through frames |
| Strict-Transport-Security | Downgrade from HTTPS to HTTP |
| Referrer-Policy | Leaking URLs to other sites |

## Task 3: OWASP Top 10 (2021 edition)
| Issue | Category |
|---|---|
| Weak password storage | A02 Cryptographic Failures |
| NoSQL injection | A03 Injection |
| XSS | A03 Injection |
| CORS misconfiguration | A05 Security Misconfiguration |
| Missing rate limiting | A07 Identification and Authentication Failures |

To research: A06 Vulnerable and Outdated Components.
A newer OWASP Top 10 edition exists (2025); check which one your instructor wants.
