=== ToolHQ Calculators ===
Contributors: toolhq
Tags: calculator, emi, sip, income tax, finance
Requires at least: 6.0
Tested up to: 6.7
Requires PHP: 7.4
Stable tag: 1.0.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Add free EMI, SIP, income tax, FD, PPF and home loan calculators to any post or page with a block or a shortcode. No ads inside the calculators.

== Description ==

ToolHQ Calculators lets you place a working personal finance calculator inside your posts and pages, so your readers can run the numbers without leaving your article.

Available calculators:

* EMI calculator (`emi`)
* SIP calculator, with optional yearly step-up (`sip`)
* Income tax calculator for India, old and new regime (`income-tax`)
* FD calculator (`fd`)
* PPF calculator (`ppf`)
* Home loan EMI calculator, with prepayment (`home-loan`)

Features:

* **Block and shortcode.** Use the "ToolHQ Calculator" block in the block editor, or `[toolhq_calculator type="emi"]` anywhere shortcodes work (classic editor, widgets, page builders).
* **No ads or tracking inside the calculators.** Each calculator is a small page with only the form, its styles and its formula.
* **Responsive.** Fits widths from 280 to 600 pixels, so it works in an article column or a sidebar.
* **Auto height.** The calculator resizes itself to fit its content. A tiny script (under 1 KB) loads only on pages that contain a calculator.
* **Lazy loading.** Calculators load only when a reader scrolls to them.
* **No account or API key needed.**

The calculators use the same formulas as the full tools on [thetoolhq.com](https://thetoolhq.com/). Results are estimates for planning, not financial or tax advice.

= External services =

This plugin embeds calculators that are hosted by ToolHQ, an external service at https://thetoolhq.com. It is needed because the calculators themselves (their forms, formulas and current tax rules) are served from ToolHQ, so they stay up to date without plugin updates.

* **What is loaded:** wherever you add a calculator block or shortcode, the page shows an iframe of `https://thetoolhq.com/embed/<calculator>/` (for example `https://thetoolhq.com/embed/emi-calculator/`). Nothing is loaded from ToolHQ on pages without a calculator, and nothing is loaded in the WordPress admin except the preview inside the block editor.
* **When:** each time a visitor views a page that contains a calculator (when the calculator scrolls into view, because the iframe uses lazy loading).
* **What data is sent:** the visitor's browser requests the calculator page from thetoolhq.com, which, like any web request, includes the visitor's IP address, browser user agent and the referring page address. The plugin itself sends no data about your site, your users or your content.
* **What the visitor types:** the numbers a visitor enters are calculated in their own browser and are not sent to ToolHQ or to your site.
* **Ads and tracking:** ToolHQ's calculator (widget) pages carry no ads.
* **Height messages:** the calculator page sends its height to your page with `postMessage`. The plugin's script accepts these messages only from `https://thetoolhq.com` and only from its own iframes.
* **Optional credit link:** off by default. If you turn it on in Settings > ToolHQ Calculators, a small "EMI calculator by ToolHQ" style link to the full calculator is shown under each calculator.

ToolHQ privacy policy: https://thetoolhq.com/privacy/
ToolHQ terms of use: https://thetoolhq.com/terms/

== Installation ==

1. In your WordPress admin, go to Plugins > Add New, search for "ToolHQ Calculators", then click Install and Activate. (Or upload the `toolhq-calculators` folder to `/wp-content/plugins/` and activate it on the Plugins screen.)
2. In the block editor, click the "+" inserter, search for "ToolHQ Calculator", add the block and choose a calculator in the block or in the sidebar.
3. Or paste a shortcode such as `[toolhq_calculator type="sip"]` into a post, page or Shortcode block.
4. Optional: go to Settings > ToolHQ Calculators to show a small credit link under each calculator.

Shortcode options:

* `type` (required): `emi`, `sip`, `income-tax`, `fd`, `ppf` or `home-loan`. The full names (for example `emi-calculator`) also work.
* `height` (optional): starting height in pixels, from 200 to 2000. The calculator still auto-fits its content.

Example: `[toolhq_calculator type="home-loan" height="600"]`

== Frequently Asked Questions ==

= Is it free? Do I need an account or API key? =

Yes, it is free, and no account, sign-up or API key is needed.

= Will it show ads or track my visitors? =

No ads are shown inside the calculators. The numbers your visitors type are calculated in their browser and are not sent anywhere. See the "External services" section above for exactly what is loaded from thetoolhq.com.

= Will it slow down my site? =

No noticeable effect. Each calculator is a few kilobytes, loads lazily inside an iframe, and the plugin adds one tiny script only on pages that contain a calculator.

= The calculator is cut off or has extra space. What can I do? =

The calculator resizes itself to fit its content. If a caching or security plugin blocks this, set a height manually, for example `[toolhq_calculator type="sip" height="620"]`, or use the Height field in the block settings.

= I see "Unknown calculator type" on my page. =

Only logged-in editors see this message; visitors see nothing. Check the `type` value in your shortcode: it must be one of `emi`, `sip`, `income-tax`, `fd`, `ppf` or `home-loan`.

== Screenshots ==

1. An EMI calculator embedded in a blog post on the front end, with loan amount, interest rate and tenure fields and the monthly EMI, total interest and total payment results.
2. The ToolHQ Calculator block in the block editor, with the calculator picker and the optional height field.

== Changelog ==

= 1.0.0 =
* First release: EMI, SIP, income tax, FD, PPF and home loan calculators, as a block and a shortcode, with automatic height and an optional credit link (off by default).

== Upgrade Notice ==

= 1.0.0 =
First release.
