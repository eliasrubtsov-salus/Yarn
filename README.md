# vulnerable-test-app

A minimal Express app with **intentionally pinned vulnerable dependencies** for testing the vulnerability remediation agent.

## Vulnerable packages

| Package | Pinned version | CVE | Severity | Description |
|---|---|---|---|---|
| `lodash` | 4.17.15 | CVE-2021-23337 | High | Command injection via `_.template` |
| `axios` | 0.21.1 | CVE-2021-3749 | High | ReDoS via `axios-cookiejar-support` proxy header parsing |
| `minimist` | 1.2.5 | CVE-2021-44906 | Critical | Prototype pollution |
| `node-fetch` | 2.6.1 | CVE-2022-0235 | High | Exposure of sensitive information to an unauthorized actor |
| `serialize-javascript` | 3.1.0 | CVE-2020-7660 | High | XSS via unsafe Unicode character serialization |
| `path-to-regexp` | 0.1.7 | CVE-2024-45296 | High | ReDoS via backtracking regex |
| `ws` | 7.4.0 | CVE-2021-32640 | Medium | ReDoS via specially crafted HTTP headers |

## Expected remediation

| Package | Fix version |
|---|---|
| `lodash` | ≥ 4.17.21 |
| `axios` | ≥ 0.21.2 |
| `minimist` | ≥ 1.2.6 |
| `node-fetch` | ≥ 2.6.7 |
| `serialize-javascript` | ≥ 3.1.1 |
| `path-to-regexp` | ≥ 0.1.10 |
| `ws` | ≥ 7.4.6 |

## Usage

```bash
yarn install
yarn start
```
