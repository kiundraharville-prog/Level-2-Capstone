# Level-2-Capstone

# WebDev Path

## About This Project
WebDev Path is a beginner-friendly website that shows the main skills needed to become a web developer. The roadmap is pulled from a Supabase database, and users can submit questions through a contact form. This project was built to practice frontend development, working with APIs, and connecting a website to a database.

## Links
- **Live Site (Netlify):**https://level2-capstone.netlify.app/
- **GitHub Repo:** https://github.com/kiundraharville-prog/Level-2-Capstone.git

## How It Works
- The site is built with HTML, JavaScript, and Bootstrap
- Roadmap steps are stored in a Supabase table called `services`
- JavaScript fetches the data and displays it on the page
- The contact form saves user messages to a Supabase table called `leads`
- Images are hosted in a Supabase Storage bucket

## Files
- `index.html` – Home page with a summary of the roadmap
- `services.html` – Displays roadmap steps using Bootstrap cards
- `contact.html` – Contact form for user questions
- `supabaseClient.js` – Connects the app to Supabase
- `home.js`, `services.js`, `contact.js` – Page-specific JavaScript

## Notes
- Uses the Supabase public (anon) key
- No secret keys are stored in the repo
- Data is transformed using JavaScript (`map`, `length`)

## Run Locally
Open the project with VS Code Live Server or any static server.
