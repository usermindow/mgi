# Minerva admissions
Use Node 22.23.1 or compatible Node 22 with node:sqlite. Run npm ci. For local development link public/assets to the existing assets directory (Windows PowerShell: New-Item -ItemType Junction -Path public/assets -Target (Resolve-Path assets)). Set MGI_PASS in .env.local to a unique random staff password. Run npm run dev or npm run build followed by npm start.

The App Router renders the original HTML templates with shared components. Staff use /admin and username admissions. In production Nginx serves /assets and requires HTTP Basic authentication for /admin. The staff API independently checks the same credentials. Keep the Nginx password file and MGI_PASS in sync. Always use HTTPS. The server binds to loopback only.

Production code lives in /opt/minerva-next, static assets in /var/www/minerva/assets, and persistent SQLite data including photos in /var/lib/minerva-app/records.sqlite. The minerva-next systemd service loads /etc/minerva.env. Keep credentials and records outside the repository. Back up SQLite with its online backup API before migrations. Submissions go to the staff inbox, with no third-party forwarding.
