# Temp-Worker repro (throwaway)

Minimal Worker used only to test whether a plain Worker deploys and runs
on this Cloudflare account, and whether D1/KV bindings attach at runtime.

- NOT CF-Navs code. No [assets], no production D1/KV, no SETUP_TOKEN.
- Deployed by `.github/workflows/repro-temp.yml` (workflow_dispatch only)
  to a per-run name `repro-<run_id>` with a throwaway D1 and KV created
  for that run and deleted afterwards (`if: always()` cleanup).
- After the repro, confirm the live cf-navs deployment is still 394bca11.
