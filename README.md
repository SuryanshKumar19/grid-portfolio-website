# Grid Portfolio Deployment

A beginner-friendly personal portfolio website using HTML, CSS Grid and JavaScript.

## Folder contents

- `index.html` - page structure and portfolio content
- `style.css` - colours, typography, CSS Grid and responsive layout
- `script.js` - mobile navigation, dark/light theme switch and automatic year
- `images/` - place your own images here

## Run the website

1. Extract the `project.zip` folder.
2. Open the `project` folder in Visual Studio Code.
3. Open `index.html` in a browser. You can also use the Live Server extension.
4. Edit the text in `index.html` and save the file.
5. Change colours and layout in `style.css`.
6. Change interactive behaviour in `script.js`.

## Personalise before submitting

- Confirm the name and college details in `index.html`.
- Replace `your-email@example.com` with your real email address.
- Replace the sample project descriptions with your actual work.
- Add your own images to the `images` folder if needed.
- Test the site at desktop and mobile widths.

## Important note

The project statement asks for HTML, CSS Grid, responsive design, Git/GitHub and AWS S3 deployment. JavaScript is included as an extra to make the site interactive. This is a static website, so no database or backend server is required.

## Git commands

Run these commands in the project folder terminal:

```bash
git init
git add .
git commit -m "Create grid portfolio website"
```

Create a repository on GitHub, then connect it (replace the URL with your repository URL):

```bash
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

## AWS S3 deployment outline

1. Create an S3 bucket.
2. Enable Static website hosting and set `index.html` as the index document.
3. Upload `index.html`, `style.css`, `script.js` and any image assets.
4. Configure access according to your institution's instructions and AWS security guidance.
5. Open the S3 website endpoint to test the deployed website.

Do not make an AWS bucket public unless your course instructions require it and you understand the security implications. For a public static site, follow the current AWS S3 website-hosting documentation and use the recommended access configuration.
