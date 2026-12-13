# PHP production build

Keep this source private. Deploy only the contents of dist to a PHP 8.3 host.
Run npm ci and npm run check. Deploy dist to the domain root.
The existing workflow uses npm run build:cpanel, which builds the same PHP site as npm run build.
Use index.php as the directory index. Remove obsolete index.html and old static JS bundles when switching from a static deployment.
Do not overwrite the cPanel-generated PHP handler. Preserve the existing server configuration.

Continue editing src/config/siteConfig.js and rebuilding. Message mode stays closed while enabled.
Timer and both modes use the configured date with a timezone and the server clock.
PHP outputs the launch presentation or the full public settings on each request.
The direct game endpoint remains in the PHP relay. Keep credentials out of siteConfig.js.
Images, downloadable files and the live status endpoint remain public. The launch screen does not authenticate visitors.
Before enabling automatic deployment, merge these changes into the repository that drives the existing workflow.
