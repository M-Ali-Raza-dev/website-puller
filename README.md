# website-puller

Generate a company website URL from a work-email domain (skips free providers).

## Install

```bash
npm install
```

## Usage

```bash
node index.js input.csv output.csv [emailCol=email]
```

Writes `website_pulled` like `https://acme.com`. Blank for free providers.

## License

MIT