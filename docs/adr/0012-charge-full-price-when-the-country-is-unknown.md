# Charge full price when we don't know the buyer's country

Purchasing-power prices depend on the buyer's country, which Cloudflare sends in the `CF-IPCountry` header. When it is missing we charge full price, so that no page waits on a network call to learn the country.

## Considered Options

- **Look the address up on ip-api.com**: we did this, and dropped it, because the course list, purchase page and lesson pages could all wait on a rate-limited outside service.
- **Bundle a MaxMind GeoLite2 database**: rejected, because it needs a licence key, a large download and monthly updates.

## Consequences

- A Student who should get a discount pays full price if the header is missing.
- That Purchase records no country, so it can be watched from anywhere.
