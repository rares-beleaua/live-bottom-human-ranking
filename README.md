# LIVE BOTTOM HUMAN RANKING

A simple static website designed for GitHub Pages. It displays a ranked list of people with a name, description, and photo.

## Quick setup

1. Create a GitHub repository.
2. Upload **all the contents** of this folder to the repository's root (so `index.html` is at the top level, not inside another nested folder).
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then click **Save**.
6. Wait for GitHub Pages to publish the site. The URL will appear in the Pages section.

## Add your photos

Upload your images into:

`assets/images/`

The starter data expects these filenames:

- `person-one.jpg`
- `person-two.jpg`
- `person-three.jpg`
- `person-four.jpg`
- `person-five.jpg`

You can use `.png`, `.webp`, or another browser-supported image format too. If you do, update that person's `image` value in `data/people.json` to match the exact filename and extension. Filenames are case-sensitive on GitHub Pages.

If you have not uploaded an image yet, the page displays a letter placeholder instead.

## Edit the ranking

Open `data/people.json`. Each person is one object with four fields:

```json
{
  "rank": 1,
  "name": "Person One",
  "description": "Write a short description here.",
  "image": "assets/images/person-one.jpg"
}
```

- Change `name` to the person's display name.
- Change `description` to their short description.
- Change `image` to the path to their image.
- Change `rank` to move them up or down. The website automatically sorts people by the numeric rank, lowest number first.

### Add another person

Copy one person object, paste it into the `people` array, add a comma between objects, and give the new person a unique rank. There is no five-person limit.

### Example: swap two people's positions

If Person Two is currently rank 2 and Person Four is rank 4, set Person Two's rank to `4` and Person Four's rank to `2`. Save the file and commit the change. The site will update after GitHub Pages republishes it.

**Tip:** Keep ranks unique (1, 2, 3, 4, 5, ...). If two people share a rank, their relative order may not be what you expect.

## Updating the site

Every time you edit `data/people.json` or upload/replace an image and commit the change, GitHub Pages republishes the site automatically. You do not need to edit `index.html`, `style.css`, or `script.js` for normal ranking updates.

## Notes

- This is a static website. It does not need a server, database, build step, or paid hosting.
- Anyone who can access the GitHub Pages URL can view the ranking.
- The ranking is edited through the JSON file in GitHub, not through an on-page admin panel.
- Google Fonts are used for typography; if the fonts cannot load, system fonts are used instead.
- For local testing, use a local web server (for example, VS Code's Live Server). Opening `index.html` directly as a `file://` URL may prevent the browser from loading the JSON file.
