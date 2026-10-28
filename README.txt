KNOCK KNOCK HANDYMAN — putting it on Netlify (about 20 minutes, all free)

PART 1: GET THE FILES ONLINE
1. Make a free GitHub account at github.com (use knockknockhandyman2@gmail.com).
2. Click "New repository". Name it knock-knock-handyman. Keep it Public. Click Create.
3. On the empty repo page click "uploading an existing file". Drag in EVERYTHING from this folder:
   index.html, admin.html, netlify.toml, package.json, README.txt, and the whole "netlify" folder.
   (Drag the folder itself so the netlify/functions/settings.mjs path is kept.) Click "Commit changes".

PART 2: NETLIFY
4. Make a free Netlify account at netlify.com, sign up with GitHub.
5. "Add new site" -> "Import an existing project" -> GitHub -> pick knock-knock-handyman. Leave the build settings alone. Click Deploy.
6. When it finishes, your site is live at something like random-name-123.netlify.app.
   Site configuration -> "Change site name" -> type knockknockhandyman. Now it's knockknockhandyman.netlify.app.

PART 3: YOUR ADMIN PASSWORD
7. Site configuration -> Environment variables -> Add a variable:
   Key: ADMIN_PASSWORD     Value: (a password only you know, 12+ characters)
8. Deploys -> "Trigger deploy" -> "Deploy site" so the password takes effect.
9. Go to knockknockhandyman.netlify.app/admin.html, log in, set your hours and prices, Save.

PART 4: BOOKINGS EMAILED TO YOU
10. Site configuration -> Forms -> "Enable form detection". Then trigger one more deploy (step 8).
11. Forms (in the left menu) -> you should see a form called "booking".
    Form notifications -> Add notification -> Email notification -> put knockknockhandyman2@gmail.com.
12. Test it: open your site, fill out a booking, check your email.

LATER, WHEN YOU BUY knockknockhandyman.com
13. Domain management -> Add a domain -> follow the steps. Netlify gives you free HTTPS for it.

If something breaks: Deploys -> click the failed deploy -> the log says why. Send that to Claude.
