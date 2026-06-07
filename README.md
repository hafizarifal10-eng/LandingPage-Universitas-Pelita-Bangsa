# LandingPageWebsite

TLU landing page (Pelita Bangsa Campus, Cikarang version) — single main page built with HTML, CSS, and JS.

How to run locally:

1. Open the folder in VS Code or any editor.
2. Open `index.html` in your browser (or use a simple static server).

To initialize git and push to GitHub (example commands):

```
git init
git checkout -b main
git add .
git commit -m "Initial commit: Landing page"
# Create a remote repo named LandingPageWebsite on GitHub then:
git remote add origin https://github.com/<your-username>/LandingPageWebsite.git
git push -u origin main
```

If you have the `gh` CLI installed you can create and push in one step:

```
gh repo create LandingPageWebsite --public --source . --remote origin --push
```
