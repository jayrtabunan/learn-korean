# Put your site online (free, public) with GitHub Pages

Time needed: about 10 minutes. You need a free GitHub account.

## 1. Create the account
1. Go to https://github.com and press **Sign up**. Verify your email.

## 2. Create a repository
1. Press the **+** (top right) > **New repository**.
2. Repository name: `learn-korean` (any name; letters, numbers, dashes).
3. Choose **Public**. Leave "Add a README" unticked. Press **Create repository**.

## 3. Upload the files
1. On the new empty repository page, press **uploading an existing file**.
2. Open the unzipped folder, select EVERYTHING inside it (**index.html**, **style.css**, **config.js**, the **assets** folder, **.nojekyll**, **README.md**) and drag it all into the GitHub page.
   Dragging the whole **assets** folder keeps its 3 files inside it. Every file is under 11 MB, so it is within GitHub's 25 MB upload limit.
   (If .nojekyll does not show in your file picker, skip it; the site still works.)
3. Wait until the upload bar finishes and all files are listed (about 20 MB in total). 
4. Press **Commit changes**.

## 4. Turn on GitHub Pages
1. Open the repository **Settings** > **Pages** (left menu).
2. Under **Build and deployment**, Source: **Deploy from a branch**.
3. Branch: **main**, folder: **/ (root)**. Press **Save**.
4. Wait 1-3 minutes and refresh. A green box shows your link:
   `https://YOUR-USERNAME.github.io/learn-korean/`

## 5. Test
- Open the link in a private window, register with a Gmail, sign in.
- Sign in as Super Admin and open the Users tab.

## 6. Optional: your own domain
Settings > Pages > **Custom domain**, then follow GitHub's DNS steps.

## 7. Updating the site later
Open the repository > **Add file** > **Upload files**, upload the new index.html (and the assets folder if it changed) with the same names and commit. The site refreshes in about a minute.

## Important limits (read this)
- Accounts, role changes and upgrades are saved per browser/device. A role you change on your laptop will not appear on a student's phone. Upgrade codes work on any device.
- To get automatic sync on all devices and password-reset emails, the site needs a database (Supabase, free). Ask Claude to add it after you create a Supabase project and have your Project URL and anon key.
- Keep your signing passphrase private. Never upload it to GitHub.

## Turn on "Sign in with Google" (optional, free)
1. Go to https://console.cloud.google.com, create a project, then open **APIs & Services > Credentials**.
2. **Create credentials > OAuth client ID**, type **Web application**.
3. Under **Authorized JavaScript origins** add `https://jayrtabunan.github.io` (and later your own domain). Create it and copy the **Client ID**.
4. On GitHub open **config.js**, press the pencil (edit), paste the Client ID between the quotes, and commit.
Until then, the Google button shows a friendly "not set up yet" message. Super Admin accounts always sign in with email and password.

## Forgot password
Students press **Forgot password?**, copy the request and send it to you. In the **Users** tab > **Upgrade & password reset codes**, choose **Password reset**, enter their Gmail and your signing passphrase, then send them the code. They paste it, choose a new password, and are signed in.

## IMPORTANT: upload the question pictures (folders p and l)
The 960 Reading and Listening questions load their pictures from two folders next to index.html:
- `p`  (Reading pictures, 24 files)
- `l`  (Listening pictures, 24 files)
They come in the separate file `question-pictures.zip` (about 55 MB). Unzip it, then in your GitHub repository press **Add file > Upload files** and drag the **p** folder in, press **Commit changes**; then do the same for the **l** folder. (GitHub accepts up to 100 files at a time and each picture file is only about 1.6 MB.)
Without these two folders the question pictures stay blank.

## If something does not work: open check.html
Go to `https://jayrtabunan.github.io/learn-korean/check.html`. It tests config.js, your Apps Script web app, the Google sign-in code and Google's library, and has a "Test Sign in with Google" button that prints the exact error. Fix any red line, then try again.
