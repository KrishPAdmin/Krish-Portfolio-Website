# Krish Patel portfolio development notes

Updated December 21, 2026. The current preview is on `development` and awaits Krish’s approval.

## Working agreement

- Work on [development](https://github.com/KrishPAdmin/Krish-Portfolio-Website/tree/development). Refresh the temporary VM preview for review. Only merge into `main` after Krish explicitly approves. Preserve the production domain in `CNAME`.
- Use Krish Patel’s GitHub identity, `KrishPAdmin`, for the author, committer and authenticated push. Check `gh auth status`, `git var GIT_AUTHOR_IDENT` and `git var GIT_COMMITTER_IDENT`. Keep credentials and private infrastructure details out of the repository.
- Preserve the dark geometric background, LimeK watermark, neon green accent (`#20fd14`), portrait, centered intro, social sidebar and translucent panels. Krish prefers typography and component improvements within that design. The earlier white and blue layout was rejected.
- Update this handoff when the design, review status or preview workflow changes.

## Design history and current behavior

| Area | Implementation |
| --- | --- |
| Typography | Chakra Petch and Space Grotesk are served locally with their licenses in `fonts/`. |
| About me | Krish selected the second design. The merged section pairs the first option’s photo, name and AMD role with the second option’s timeline and dropdowns. Six groups contain 63 entries including awards. The previous `#about-2` link goes to `#about`. |
| Scrollbar | A floating green handle shows progress on desktop. Hover or focus to reveal shortcuts. Click for an instant jump. Tab reaches the links and Escape dismisses them. Touch devices retain native scrolling. |
| Mobile menu | A hamburger opens a modal with the active section highlighted. Co-op, Notes, Servers and Contact lead to the existing sites. Close with the button, Escape or the backdrop. |
| Latest on GitHub | The carousel advances one repository at a time. It supports arrow buttons, keyboard controls and touch scrolling. The direct GitHub link remains available independently of the API. |
| My projects | Ten rows keep the visual on the left and text on the right. Narrow screens stack them. Select a screenshot to visit its site. Use the expand control to view the full image and Escape to return. |
| Footer | The profile and direct email link sit beside labeled LinkedIn, GitHub, YouTube, Instagram, Discord and Contact links. The year updates automatically. Back to top returns to the intro. |

## Latest profile and local AI updates

- Use TMU throughout the site. The timeline records a June 2026 Computer Engineering graduation and the transition from a PEY co-op to full-time work on the same AMD team, with increased responsibility for automation and debugging.
- Server Infrastructure includes local AI inference, Open WebUI, Hermes, MCP, Paperclip and Discord integration. Keep public descriptions at the software level. Omit private infrastructure details.
- The first project, `#discord-bot`, shows four illustrative conversations (Meet HQ, Lab health, Backups and Code review). The supplied image in `pics/KrishAdmin-HQ-LLM-Discord-Profile.png` shows the bot identity at its original 211 × 42 resolution. Its status indicator is part of the image. They are written examples with no connection to Discord, live lab data or private endpoints. “Explore the stack” opens the Server Infrastructure dropdown.
- Test all four examples, the dropdown link and the nine project images.

## File map

| File | Responsibility |
| --- | --- |
| `index.html` | Page content, section links, timeline, skill groups, projects, dialogs and footer |
| `css/base.css` | Font, theme, background, shared components, intro, social links and footer |
| `css/navigation.css` | Header, mobile menu, scrollbar and section picker |
| `css/sections.css` | About, skills, repository cards, project rows, image viewer and responsive layouts |
| `js/navigation.js` | Active section, jumps, progress, mobile dialog and footer year |
| `js/github.js` | Public GitHub data, cache, fallback and carousel controls |
| `js/projects.js` | Bot examples and infrastructure link |
| `pics/`, `svg/`, `fonts/` | Local media, background and font assets |

Edit the internal links in `#mobileMenu .sections` to update both the phone menu and the desktop picker. The picker clones this list at startup. Keep each link’s fragment aligned with its target ID. The desktop header also has its own links.

The GitHub feed requests the 100 most recently updated public repositories for KrishPAdmin, skips archived repositories and forks, and shows up to ten. It uses no API token. A successful response is cached locally for 15 minutes. If refresh fails, the page labels saved results or offers a direct GitHub link when no cache exists.

## Preview workflow

This is a static site with JavaScript modules. Serve it over HTTP or HTTPS. No package installation or build is required.

The review VM uses a temporary Nginx container called `krish-portfolio-preview`. The document root is a separate, read-only mount. From the checkout on that VM, inspect the mount and copy changed runtime files into the existing staging directory.

```sh
docker inspect krish-portfolio-preview --format '{{range .Mounts}}{{.Source}} -> {{.Destination}}{{end}}'
for file in index.html css/*.css js/*.js; do
  install -Dm644 "$file" "../portfolio-preview/$file"
done
```

When adding assets, copy each referenced file to the same relative path under the preview directory. Keep the Git checkout and development notes outside that directory.

For an independent localhost preview from the project root, use a fresh temporary directory.

```sh
preview_dir="$(mktemp -d)"
cp -R index.html css js fonts pics svg "$preview_dir/"
python3 -m http.server 8000 --bind 127.0.0.1 --directory "$preview_dir"
```

Open [the local preview](http://127.0.0.1:8000/). Stop it with Ctrl+C. The VM preview runs separately.

## Review checklist

- Check 320, 390, 768, 1025 and 1366 pixel widths. Confirm the local font, background, watermark, social icons and images load.
- Try all five section jumps, drag the handle, tab through the picker and press Escape. Test the phone menu with touch and keyboard.
- Confirm the single profile, timeline, dropdowns and total of 63 entries. Test both carousel directions and simulate an API failure with and without saved results.
- Open all nine images and close them. Check the footer links, email destination and Back to top.
- Check external destinations before release. Devpost presented a browser challenge during automated verification. The original MakeUofT link is preserved.
- Run `git diff --check` and compare staged runtime files with the VM preview. After pushing, verify the commit author and committer on GitHub. Keep `main` unchanged while review is pending.

## Shared layout

The six sites use 80% of the viewport for desktop content panels and footers. At 1024 CSS pixels and below they use 92%. Adjust `--content-width` in `css/base.css` consistently across sites. The desktop header highlights the current site and the compact header shows its name beneath Krish Patel.

## Visual trial

Chakra Petch Bold (Fontsource 5.3.1) is used for headings, navigation and buttons. Space Grotesk Variable (Fontsource 5.3.1) is used for body text. The background retains the geometric texture and LimeK watermark. Circuit pulses respect reduced motion and can be paused in the footer.

Krish approved the landing page captures on December 21, 2026. Release to main still requires separate approval.

## Website gallery

The portfolio and Server Uses share seven matching 2560 × 1440 PNG files in `pics/`. Chromium captured the six approved development landing pages at 1× scale and the public Gooselator landing page. For future refreshes, wait for design approval, start at the top of each page, wait for fonts and visible images, capture the viewport only and copy the same files into both repositories. Preserve project photos and the bot profile.

Each screenshot and its action link lead to the same site. The separate expand button opens the full image using `js/viewer.js` and `css/viewer.css`. Test the seven pairs of links, keyboard access and Escape, and verify that preview-only addresses do not enter production HTML.

The bottom-right K uses the original LimeK asset and one continuous outer path in one 510 × 510 SVG. The pulse travels around the outside of the K. The circuit layer reserves this corner at all screen sizes. The footer motion control pauses both the K and the circuit traces. Reduced motion keeps the watermark static.

## Navigation and heading motion

Home, About Me and Projects lead the desktop navigation. The mobile menu places Projects immediately after About Me. The scrollbar picker follows the page’s reading order. Only page titles and second-level section headings have a fine moving underline. Each light follows the rendered text width, including the widest line on wrapped headings. It gets its own randomized starting phase and speed when the page loads. The footer animation control pauses it along with the circuit and watermark, and reduced motion leaves the rule static. Keep the bottom-right corner clear for the K.
