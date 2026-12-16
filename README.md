# Tournament Sign-Ups

Phone page for the Streator Bulldog Wrestling Club in Streator, IL. It lists the remaining regular-season tournaments, sign-up links, fees, deadlines, and the IKWF postseason.

## Update counts and links

Edit `js/data.js`. That file holds every tournament, flyer, fee, deadline, registration link, and the postseason section.

Save the file and refresh the page. There is no build step and no server.

- `status` is `"open"`, `"notopen"`, or `"home"`.
- Set `home: true` on the club's own tournament so the sign-up button stays hidden.
- `pct` from 0 to 100 draws the red fill bar. Leave it off when there is no percent.
- `flyer` is the full flyer URL. Use `""` to show "Flyer coming soon".
- Set `btn` only when the red button should say something other than "Sign Up — {platform}".
- Update `snapshot` when the registered counts change.

## Look at it locally

Open `index.html` in a browser, or serve this folder with any static file server.
