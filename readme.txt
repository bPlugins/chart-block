=== Chart Block ===
Contributors: bplugins, abuhayat, shihabshamim
Donate link: https://www.buymeacoffee.com/abuhayat
Tags: block, chart, charts, chart block, Gutenberg block
Requires at least: 6.6
Tested up to: 7.2
Stable tag: 1.2.3
Requires PHP: 7.4
License: GPLv3 or later
License URI: http://www.gnu.org/licenses/gpl-3.0.html

Represent your data by symbols, such as bars, lines, or pie charts .

== Description ==

This plugin can represent tabular numeric data, functions or some kinds of quality structure and provides different info.


**[Live Demo](https://bblockswp.com/demo/chart/) | [Support](https://bplugins.com/support/)**

== Key Features – Free Version ==
* **10 Chart Types:** Bar (column, grouped and stacked; vertical or horizontal), Pie, Line (single and multi-line), Scatter / Bubble, Radar, Gauge, Funnel, Heatmap and Candlestick charts, plus the Combo chart (Chart.js) used by charts made with earlier versions.
* **Switch Chart Type:** Change the chart type at any time from the block settings or the toolbar.
* **Titles & Labels:** Chart title and subtitle, each with a show/hide option; axis labels and an axis show/hide toggle on the Bar chart; axis labels on the Scatter chart; the needle value, minimum and maximum on the Gauge chart; axis show/hide on the Heatmap and Candlestick charts; Curve Type on multi-line charts; segment separation on the Pie chart.
* **Custom Dimensions:** Set the chart width and height, with separate values for desktop, tablet and mobile on most chart types (the Combo chart uses one width and height for all devices).

* **Data Management:**
    - **Manual Data:** Add, edit, sort and remove data directly in the block editor.
    - **CSV & JSON Import:** Import datasets from CSV or JSON files, with downloadable sample files.

* **Styling:** Colors, backgrounds and typography (font family, weight and responsive font sizes) for titles, labels and values.
* **Shortcode Support:** Create charts under Chart > Add New Chart and show them anywhere with the `[chart_block id="123"]` shortcode.
* **Responsive Design:** All charts are fully responsive and work on all devices.

== Pro Version ==
* **Advanced Controls:** Donut & Semi-circle mode on the Pie chart.
* **Professional Styling:** Show/hide switches for the Legend on the Bar, Pie, multi-line, Scatter and Heatmap charts and for the Grid on the Bar, Scatter, Radar and Candlestick charts; show/hide switches for value labels, and a value format, on the Bar, Pie, Gauge and Heatmap charts; Scatter lines; show/hide switches for Funnel labels and percentages, plus Funnel gap and neck width; a show/hide switch for Candlestick stats.
* **Enhanced Visuals:** Point Style, Point Size and Fill Area on the new single-line and multi-line charts; Line Color and Curve Type on the single-line chart.
* **Front-end Download Button:** A download button for visitors, shown or hidden on the Bar, Pie, multi-line, Scatter, Radar, Gauge, Funnel, Heatmap and Candlestick charts.
* **Animation Controls:** Turn the gauge needle and value animation on or off.
* **Customization:** Currency Symbols, Heatmap color scales and custom Low/Medium/High heatmap colors.
* **Live Data Hub:** Fill charts from Google Sheets (public or private sheets) or WooCommerce order reports, refreshed as often as you choose.



= How to use =
- First, install the Chart Block plugin
- Add the Chart Block from the block category called "Widgets" in the Gutenberg editor.
- You can change block settings from the right-side settings sidebar.
- Enjoy!

* For Installation help click on Installation Tab


= Feedback =
- Did you like this plugin? Dislike it? Do you have a feature request? [Please share your feedback with us](mailto:support@bplugins.com 'Send feedback')


### Check out the Parent Plugin of this plugin-

[**B Blocks**](https://bblockswp.com) – A blocks collection and page building tool for Gutenberg.


### Check out our other WordPress Plugins-

[**Html5 Video Player**](https://bplugins.com/products/html5-video-player/) – Display videos as single and playlist in multiple skins.

[**PDF Poster**](https://bplugins.com/products/pdf-poster/) – Display/Embed PDF files with different styles.

[**Html5 Audio Player**](https://bplugins.com/products/html5-audio-player/) – Listen audios with awesome visuals.

[**StreamCast**](https://bplugins.com/products/streamcast-radio-player/) – Customizable radio player with different skins.

[**3D Viewer**](https://bplugins.com/products/3d-viewer/) – Embed 3D models and 3D products with interaction.

[**Advanced Post Block**](https://bplugins.com/products/advanced-post-block/) – Show posts and custom posts in different layouts.

== External Services ==

Chart Block works without any external service. Nothing is sent anywhere on activation or when a page with a chart is viewed, except in the cases below.

= Google Fonts =

* **When:** Only after an administrator turns on **Chart > Help And Demo > Settings > Load Google Fonts** (off by default), and only for a chart whose title or subtitle uses a Google font in the block's Typography settings. Sites that already showed such a font before this setting existed start with it on, so their charts look the same after the update. The default chart font, Manrope, is bundled with the plugin and never loaded from Google.
* **What:** The chart page (and the block editor) loads the font's stylesheet from fonts.googleapis.com and the font files from fonts.gstatic.com. Each visitor's browser sends its IP address, user agent and the requested font to Google.
* **Terms of Service:** [https://policies.google.com/terms](https://policies.google.com/terms)
* **Privacy Policy:** [https://policies.google.com/privacy](https://policies.google.com/privacy)

= Freemius checkout =

* **When:** Only when an administrator clicks a buy button on the plugin's **Help And Demo > Pricing** or **Help And Demo > Feature Comparison** page. The checkout opens in a new browser tab at checkout.freemius.com; nothing is loaded before the click.
* **What:** The product and plan chosen, and the details the buyer enters on the checkout page.
* **Terms of Service:** [https://freemius.com/terms/](https://freemius.com/terms/)
* **Privacy Policy:** [https://freemius.com/privacy/](https://freemius.com/privacy/)

The plans and prices on the Pricing and Feature Comparison pages are bundled with the plugin. The links on the Help And Demo pages (demos on bblockswp.com, documentation and support on bplugins.com) are ordinary links: nothing is requested until you click one.

== Source Code & Build ==

The JavaScript and CSS in the `build/` folder are compiled. The human-readable source is public on GitHub:

* **Chart Block:** [https://github.com/bPlugins/chart-block](https://github.com/bPlugins/chart-block) (this release: tag `v1.2.3`, [https://github.com/bPlugins/chart-block/tree/v1.2.3](https://github.com/bPlugins/chart-block/tree/v1.2.3))
* **bpl-tools** (shared bPlugins editor and dashboard components, tag `v3.0.0`): [https://github.com/bPlugins/bpl-tools/tree/v3.0.0](https://github.com/bPlugins/bpl-tools/tree/v3.0.0)

To build:

1. Clone both repositories at the tags above into the same parent folder, so that `bpl-tools/` sits next to `chart-block/`. bpl-tools needs no install of its own.
2. In `chart-block/`, run `npm ci`, then `npm run build`. The output is written to `build/`.

== Third-Party Libraries ==

* **Chart.js** 4.6.3 – MIT License – [https://www.chartjs.org](https://www.chartjs.org) (`assets/js/chart.min.js`, used by the Combo chart)
* **React Router** – MIT License – [https://github.com/remix-run/react-router](https://github.com/remix-run/react-router) (admin dashboard)
* **Immer** – MIT License – [https://github.com/immerjs/immer](https://github.com/immerjs/immer)
* **dnd kit** (@dnd-kit/core, sortable, utilities, modifiers) – MIT License – [https://github.com/clauderic/dnd-kit](https://github.com/clauderic/dnd-kit) (drag-and-drop sorting in the block settings)
* **bpl-tools** – GPL-2.0-or-later – [https://github.com/bPlugins/bpl-tools](https://github.com/bPlugins/bpl-tools)
* **Manrope** font – SIL Open Font License 1.1 – [https://github.com/googlefonts/manrope](https://github.com/googlefonts/manrope) (bundled default chart font)
* **Lato** and **Roboto** fonts – SIL Open Font License 1.1 – (bundled for the admin dashboard)

== Installation ==

= From Gutenberg Editor: =
1. Go to the WordPress Block/Gutenberg Editor
2. Search For **Chart Block**
3. Click on the **Chart Block** to add the block

= Download & Upload: =
1. Download the **Chart Block** plugin (*.zip file*)
2. In your admin area, go to the Plugins menu and click on **Add New**
3. Click on **Upload Plugin** and choose the **`chart-block.zip`** file and click on **Install Now**
4. Activate the plugin and Enjoy!

= Manually: =
1. Download and upload the **Chart Block** plugin to the **`/wp-content/plugins/`** directory
2. Activate the plugin through the Plugins menu in WordPress


== Frequently Asked Questions ==

= Is Chart Block free? =

Yes, Chart Block is a free Gutenberg block plugin.

= Does it work with any WordPress theme? =

Yes, it will work with any standard WordPress theme.

= Can I change block settings? =

Yes, you can change block settings from the Gutenberg block editor's right sidebar.

= How many times can I reuse a block? =

You can use unlimited times as you want.

= Where can I get support? =

You can post your questions on the [support forum here](https://wordpress.org/support/plugin/chart-block/)


== Screenshots ==

1. Bar Chart Preview
2. Bar Chart Settings One
3. Bar Chart Settings Two (Pro: Value, Grid and Legend Show/Hide, Value Format, Front-end Download Button)
4. Bar Chart Settings Three (Pro: Value, Grid and Legend Show/Hide, Front-end Download Button)
5. Bar Chart Settings Four (Pro: Value, Grid and Legend Show/Hide, Value Format, Front-end Download Button)
6. Pie Chart Preview
7. Pie Chart Settings One (Pro: Value Format, Label Show/Hide, Legend Show/Hide, Semi Circle, Donut, Front-end Download Button)
8. Pie Chart Settings Two
9. Line Chart Types: MultLine/Single
10. Line Chart Settings One (Pro: Line Color, Curve Type, Point Style, Point Size, Fill Area)
11. Line Chart Settings Two (Pro: Point Style, Point Size, Fill Area, Legend Show/Hide, Front-end Download Button)
12. Line Chart Settings Three
13. Scatter Chart Preview
14. Scatter Chart Settings One (Pro: Legend Show/Hide, Front-end Download Button, Grid Lines Show/Hide, Show Line)
15. Scatter Chart Settings Two
16. Radar Chart Preview
17. Radar Chart Settings One (Pro: Front-end Download Button)
18. Radar Chart Settings Two (Pro: Radial Grid Lines Show/Hide)
19. Gauge Chart Types
20. Gauge Chart Settings One (Pro: Front-end Download Button)
21. Gauge Chart Settings Two (Pro: Value Position, Value Format, Needle/Value Animation On/Off)
22. Funnel Chart Types: Horizantal/ Vertical
23. Funnel Chart Settings One (Pro: Front-end Download Button, Neck Width, Funnel Gap, Percentages and Labels Show/Hide)
24. Funnel Chart Settings Two
25. Heatmap Chart Preview
26. Heatmap Chart Settings One (Pro: Values and Legend Show/Hide, Value Format, Front-end Download Button)
27. Heatmap Chart Settings Two
28. Candlestick Chart Types: Candlestick/Hollow
29. Candlestick Chart Types: HLC/OHLC
30. Candlestick Chart Types: Heikin-Aswhi/Line
31. Candlestick Chart Types: Area
32. Candlestick Chart Settings One (Pro: Currency Symbol, Grids Show/Hide)
33. Candlestick Chart Settings Two (Pro: Stats Show/Hide, Front-end Download Button)
34. Line Chart
35. Bar Chart with Subtitle
36. Pie Chart with Text, Background and Grid line color
37. Rader Chart without Title
38. Doughnut Chart
39. Polar Area Chart
40. (Pro) Live Data Hub – Google Sheets: connect a public sheet
41. (Pro) Live Data Hub – Google Sheets: connect a private sheet with a service account
42. (Pro) Live Data Hub – WooCommerce reports settings
43. (Pro) Live Data Hub – setup guidelines
44. (Pro) Live Data Hub – block settings



== Changelog ==

= 1.2.3 – 19 December 2026 =
* **Security**: Values saved in a chart's settings are now escaped and sanitised before they are printed (currency symbol, CSS values, chart colours, shortcode output).
* **Privacy**: The plugin no longer contacts bPlugins servers. Pricing and plan data are bundled, and Google Fonts load only after an administrator turns them on (sites that already used them keep them on).
* **Update**: The default chart font (Manrope) and the dashboard fonts are bundled with the plugin.
* **Update**: Chart.js updated from 3.5.1 to 4.6.3. Charts made with earlier versions look the same.
* **Removed**: Freemius SDK, the promotional banner, the Black Friday deal page and the Our Plugins page.
* **Fix**: The Free and Pro feature lists now match what each version includes.
* **Update**: The unprefixed `chartJS` script handle is no longer registered. Chart Block uses `chart-block-chartjs`; custom code that still needs `chartJS` can turn it back on with `add_filter( 'chart_block_register_chartjs_alias', '__return_true' );`.
* **Dev**: The source builds from a clean checkout (`npm ci && npm run build`).

= 1.2.2 – 02 December 2026 =
* **New**: Added a Black Friday deal page with live sale prices; the promotional banner and plugin action link now open it.

= 1.2.1 – 17 November 2026 =
* **Update**: Added Black Friday & Cyber Monday (BFCM) promotional banner.


= 1.2.0 – 09 September 2026 =
* (Pro) Live Data Connecting (Google Sheets & WooCommerce Orders)

= 1.1.9 – 20 August 2026 =
* Fix the JavaScript conflict.

= 1.1.8 – 12 August 2026 =
* Improved the admin dashboard UI.

= 1.1.7 – 18 May 2026 =
* Added 9 new chart types: Bar, Pie, Line, Scatter, Radar, Gauge, Funnel, Heatmap and Candlestick
* Added ShortCode
* Added Admin Dashboard

= 1.1.6 =
* **Fix:** Border Issue

= 1.1.5 =
* Performance Improvement

= 1.1.4 =
* Add translate feature

= 1.1.3 =
* Reduce PHP Code
* Performance Improvement

= 1.1.2 =
* Add option for height

= 1.1.1 =
* Reduce PHP Code

= 1.1.0 =
* Add option for show hide X or Y scales

= 1.0.5 =
* Add option for showing hide grid lines

= 1.0.4 =
* Add the download option for the chart

= 1.0.3 =
* Performance upgrade.

= 1.0.2 =
* Update theme and Colors.

= 1.0.1 =
* Add an option to change the point size.
* Fix border size when hovering.

= 1.0.0 =
* Initial Release.


== Upgrade Notice ==

= 1.2.3 =
Security and privacy release: escapes saved chart settings, removes the Freemius SDK and promotions, and bundles the default font and pricing data. Google Fonts: sites that already use one in a chart keep it on; on new sites an admin turns it on in Settings > Load Google Fonts. Please update.

= 1.1.8 – 17 June 2026 =
This version includes improved admin dashboard UI. Please update for the best experience.


= 1.1.7 – 18 May 2026 =
This version includes 9 new chart types, admin dashboard improvements, and shortcode support. Please update for the best experience.