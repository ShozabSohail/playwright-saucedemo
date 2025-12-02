# How to Push Code to GitHub & Run CI Automatically

## **Step 1: Initialize Git (First Time Only)**

If you haven't already set up Git in this project:

```powershell
cd c:\Users\NEXGEN\Documents\Playwright_MCP
git init
git config user.name "Your Name"
git config user.email "your.email@example.com"
```

---

## **Step 2: Stage All Changes**

Add all your project files to Git:

```powershell
git add .
```

Or add specific files:

```powershell
git add pages/ tests/ fixtures/ utils/ playwright.config.ts package.json README.md
```

Check what's staged:

```powershell
git status
```

---

## **Step 3: Create a Commit**

Save a snapshot of your changes with a message:

```powershell
git commit -m "Initial Playwright framework setup with Allure reporting"
```

Or more detailed:

```powershell
git commit -m "Add Playwright POM framework with 10 login tests, Allure reporter, and CI workflow"
```

---

## **Step 4: Add Remote GitHub Repository**

Link your local project to a GitHub repository:

```powershell
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
```

Example:

```powershell
git remote add origin https://github.com/johndoe/playwright-saucedemo.git
```

Verify:

```powershell
git remote -v
```

---

## **Step 5: Push to GitHub**

Push your code to the main branch:

```powershell
git branch -M main
git push -u origin main
```

---

## **What Happens Next (Automatically)**

1. **GitHub Actions triggers** the CI workflow (`.github/workflows/ci.yml`)
2. **Tests run automatically:**
   - Chromium browser tests on Ubuntu
   - 10 login tests execute
   - Allure report is generated
3. **Artifacts are saved:**
   - Go to GitHub Actions tab in your repo
   - Click on the workflow run
   - Download `allure-results`, `allure-report`, `playwright-report`

---

## **Step 6: Check CI Status**

Go to your GitHub repo:
1. Click **Actions** tab
2. You'll see your workflow run
3. **Green ✅** = All tests passed
4. **Red ❌** = Some tests failed (click to see details)

---

## **Step 7: Download Reports**

In the workflow run page:
1. Scroll down to **Artifacts**
2. Download `allure-results` or `playwright-report`
3. Extract and open `index.html` locally to view the report

---

## **Quick Reference: Git Commands**

| Command | What it does |
|---------|------------|
| `git status` | Check what's changed |
| `git add .` | Stage all changes |
| `git commit -m "message"` | Save changes with message |
| `git push` | Push to GitHub |
| `git pull` | Pull latest from GitHub |
| `git log` | View commit history |

---

## **If Developers Push Code**

When another developer pushes changes:

1. Pull the latest code:
   ```powershell
   git pull origin main
   ```

2. Install any new dependencies:
   ```powershell
   npm install
   ```

3. CI runs automatically on GitHub
4. Download reports from GitHub Actions

---

## **GitHub Actions Workflow**

When you push, the CI automatically:

```
Your Code → GitHub → Actions Triggers → Install → Run Tests → Generate Reports → Save Artifacts
                           ↓
                    `.github/workflows/ci.yml`
```

---

## **File Structure on GitHub**

After push, your repo will have:

```
YOUR_REPO/
├── .github/
│   └── workflows/
│       └── ci.yml                    ← CI Configuration
├── pages/
│   ├── LoginPage.ts
│   └── InventoryPage.ts
├── tests/
│   └── login/
│       ├── login.spec.ts
│       ├── negative-login.spec.ts
│       └── security-login.spec.ts
├── fixtures/
│   └── users.json
├── utils/
│   ├── testHelper.ts
│   └── logger.ts
├── playwright.config.ts
├── package.json
├── README.md
└── .gitignore                        ← (Optional) Exclude node_modules, reports
```

---

## **Optional: Create .gitignore**

Create a `.gitignore` file to exclude unnecessary files:

```
node_modules/
allure-results/
allure-report/
playwright-report/
test-results/
.env
.DS_Store
```

---

## **Complete Push Workflow (One Command at a Time)**

```powershell
# 1. Check status
git status

# 2. Stage changes
git add .

# 3. Commit
git commit -m "Playwright framework with Allure and CI"

# 4. Push
git push -u origin main
```

---

## **Done!**

Your code is on GitHub and tests will run automatically every time you or a team member pushes changes! 🚀

