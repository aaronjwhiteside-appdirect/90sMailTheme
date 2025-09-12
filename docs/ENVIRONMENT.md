# Environment Variables & Configuration

List and describe required or optional environment variables for running and deploying this project.

## Local Development
- Create a `.env` file at the project root (ignored by git)
- Prefix custom variables with `VITE_` to expose to the client (Vite requirement)

## Example Variables
```
# Backend API endpoint (if using API)
VITE_API_BASE_URL=https://api.example.com

# Analytics key
VITE_ANALYTICS_KEY=your-key-here
```

## Usage
Access variables via `import.meta.env.VITE_SOMETHING` in code.

## Production
- Configure variables in your hosting/CD pipeline or in a `.env.production` file
- Never commit secrets or sensitive values to source control!

---

Update/add as the project configuration evolves.
