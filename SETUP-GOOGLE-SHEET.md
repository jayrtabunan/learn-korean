# Use your Google Drive as the live database (Google Sheet)

You need: your Google account and about 15 minutes. Do this once.

Files you were given:
- `Learn Korean Database.xlsx`  (the sheet template, already has your 3 Super Admins)
- `Code.gs`                    (the script that runs inside the sheet)
- the website package          (index.html, style.css, config.js, assets)

## Step 1. Put the sheet on your Drive
1. Go to https://drive.google.com and press **New > File upload**. Choose `Learn Korean Database.xlsx`.
2. Right-click the uploaded file > **Open with > Google Sheets**.
3. In the sheet press **File > Save as Google Sheets** (this converts it; use the new copy from now on).
4. Keep it PRIVATE. Do not share it with students. It stores their scrambled passwords.

## Step 2. Add the script
1. In the Google Sheet press **Extensions > Apps Script**.
2. Delete everything in the editor. Open `Code.gs` in any text editor, copy ALL of it, paste it in, press the save icon.
3. At the top of the code check `ADMIN_EMAIL` is your Gmail (upgrade requests are emailed there).
4. In the toolbar pick the function **setup** and press **Run**. Google asks for permission:
   press **Review permissions**, choose your account, **Advanced > Go to project (unsafe)** (this is your own script), **Allow**.

## Step 3. Publish it as a web app
1. Press **Deploy > New deployment**. Press the gear icon > **Web app**.
2. Description: `Learn Korean`. **Execute as: Me**. **Who has access: Anyone**.
3. Press **Deploy** and copy the **Web app URL** (it ends with `/exec`).

## Step 4. Connect the website
1. Open your GitHub repository, click **config.js**, press the pencil icon.
2. Paste the URL between the quotes after `sheetUrl:` and press **Commit changes**.
3. Also upload the new `index.html`, `style.css` and the `assets` folder from the website package (replace the old ones).
4. Wait 1-2 minutes, open your site in a private window.

## Step 5. Test
1. Register a test Gmail on your phone. Check the **Users** tab in the sheet: a new row appears.
2. Sign in on a laptop with the same account. It works.
3. As Super Admin, open the site's **Users** tab and change that student's role. The student's page updates by itself within about a minute (or when they return to the tab).
4. As the student press **Upgrade** > **Send upgrade request**. You get an email, and the request shows under **Upgrade requests** in the Users tab. Press **Approve**.
5. Press **Forgot password?**, enter the Gmail, and check the email for the 6-digit code.

## Good to know
- Your 3 Super Admin emails and passwords stay the same as before.
- You can also change `role` (Basic, Pro, Max) or `active` (TRUE/FALSE) directly in the Users sheet.
- Never edit the `salt` or `hash` columns.
- If you edit Code.gs later: **Deploy > Manage deployments > pencil > Version: New version > Deploy**. The link stays the same.
- Free Google accounts can send about 100 emails a day. That is plenty for reset codes and requests.
- If the sheet link is unreachable, the site falls back to sign-in on that device only.
- To turn on "Sign in with Google", create a Google OAuth Client ID and paste it into `config.js` (see HOW-TO-PUBLISH.md). Optional.
