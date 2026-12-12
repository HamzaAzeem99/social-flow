# SocialFlow Studio (React frontend starter)

## Run locally
1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. Run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the local URL shown by Vite.

## Included
- Responsive React dashboard with reusable components
- Day/night theme toggle
- Industry, language, tone and goal selectors
- Multi-platform selection
- Demo account connect/disconnect controls
- AI-style draft generation and editable preview modal
- Approve/publish confirmation state (demo only)

## Important before real publishing
This is a frontend prototype. It does not yet connect real social accounts, call an AI provider, or publish posts. For production:
- Create a backend (Node.js/Express or serverless API).
- Keep AI and social-platform secrets on the server, never in React/Vite client code.
- Implement each platform's official OAuth flow and required permissions.
- Store tokens securely (encrypted at rest), add token refresh, user consent and disconnect.
- Implement platform-specific media/caption validation and publishing endpoints.
- Only show "Published" after the platform API confirms success. The current approval notice explicitly says demo mode.
