# Pet Pros Services travel widget

This static GitHub Pages widget recreates the pet travel comparison and referral commission mockups. Open `index.html` locally to review it. The widget has no build step or server dependencies.

## Publish on GitHub Pages

Commit and push the files to `main`. In the repository’s **Settings → Pages**, select **Deploy from a branch**, select `main` and `/(root)`, then save.

For the current repository, the expected Pages URL is `https://nativenewengland.github.io/websitefeature/`. Use the URL confirmed by GitHub in the iframe below.

```html
<iframe
  src="https://nativenewengland.github.io/websitefeature/"
  title="Pet Pros Services travel comparison and referral widget"
  width="100%"
  height="900"
  style="border:0;display:block"
  loading="lazy"
  allow="clipboard-write"
></iframe>
```

Paste the iframe into a website that permits HTML embeds. GitHub repository README pages strip iframe markup, so use a regular link there.

## Demo behavior

Trip inputs update the example cabin comparison. The assisted travel price and referral commissions reproduce the concept values. The quote action prepares a copyable summary, including the optional partner code, and provides a call link. The static widget does not submit requests, enroll partners, or fetch live fares or airline rules.
