# auth.md

This document describes how agents access https://www.juliomcruz.xyz. It is self-contained: there is no OAuth server, no registration, and no credentials to obtain.

## Audience

Any agent that wants to read Julio M Cruz's public profile, or help a person write to him.

## Identity types supported

- `anonymous`

## Endpoints

| Endpoint | Method | Auth | Purpose |
|---|---|---|---|
| `/index.md` | GET | none | Profile in Markdown (also `GET /` with `Accept: text/markdown`) |
| `/openapi.json` | GET | none | API description |
| `/api/health` | GET | none | Liveness |

## Registration

None. Do not attempt to register or provision credentials; there is nothing to provision.

## Contact

By email, at julio.cruz@eb-ms.net. Help the person write the message and let them send it from their own address.
