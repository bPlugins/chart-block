=== Chart Block ===
Contributors: bplugins, abuhayat, shihabshamim
Donate link: https://www.buymeacoffee.com/abuhayat
Tags: block, chart, charts, chart block, Gutenberg block
Requires at least: 6.5
Tested up to: 7.2
Stable tag: 1.2.2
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
* **Titles & Labels:** Chart title, subtitle and axis labels, each with show/hide options.
* **Custom Dimensions:** Set the chart width and height, separately for desktop, tablet and mobile.

* **Data Management:**
    - **Manual Data:** Add, edit, sort and remove data directly in the block editor.
    - **CSV & JSON Import:** Import datasets from CSV or JSON files, with downloadable sample files.

* **Styling:** Colors, backgrounds and typography (font family, weight and responsive font sizes) for titles, labels and values.
* **Shortcode Support:** Create charts under Chart > Add New Chart and show them anywhere with the `[chart_block id="123"]` shortcode.
* **Responsive Design:** All charts are fully responsive and work on all devices.

== Pro Version ==
* **Advanced Controls:** Segments Separate, Donut & Semi-circle mode.
* **Professional Styling:** Toggle Legend, Grid & Axis on the Bar, Pie, Line, Scatter, Radar, Gauge, Funnel, Heatmap and Candlestick charts.
* **Enhanced Visuals:** Point Styles, Fill Area and Curve Types for Line charts.
* **Download Button:** Show or hide it on the Bar, Pie, Line, Scatter, Radar, Gauge, Funnel, Heatmap and Candlestick charts.
* **Animation Controls:** Full control over chart animations and speed.
* **Customization:** Currency Symbols, Heatmap color scales and Advanced Data Editor.
* **Live Data Connecting** (Google Sheets & WooCommerce Orders)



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

* **When:** Only when an administrator clicks a buy button on the plugin's **Help And Demo > Pricing** page. The checkout opens in a new browser tab at checkout.freemius.com; nothing is loaded before the click.
* **What:** The product and plan chosen, and the details the buyer enters on the checkout page.
* **Terms of Service:** [https://freemius.com/terms/](https://freemius.com/terms/)
* **Privacy Policy:** [https://freemius.com/privacy/](https://freemius.com/privacy/)

The plans and prices on the Pricing and Feature Comparison pages are bundled with the plugin. The links on the Help And Demo pages (demos on bblockswp.com, documentation and support on bplugins.com) are ordinary links: nothing is requested until you click one.

== Source Code & Build ==

The JavaScript and CSS in the `build/` folder are compiled. The human-readable source is included in the plugin's `src/` folder and is also public:

* **Chart Block:** [https://github.com/bPlugins/chart-block](https://github.com/bPlugins/chart-block)
* **bpl-tools** (shared bPlugins editor and dashboard components, version 3.0.0): [https://github.com/bPlugins/bpl-tools](https://github.com/bPlugins/bpl-tools)

To build:

1. Clone both repositories into the same parent folder, so that `bpl-tools/` sits next to `chart-block/`.
2. In `chart-block/`, run `npm ci`, then `npm run build`. The output is written to `build/`.

== Third-Party Libraries ==

* **Chart.js** 3.5.1 – MIT License – [https://www.chartjs.org](https://www.chartjs.org) (`assets/js/chart.min.js`, used by the Combo chart)
* **React Router** – MIT License – [https://github.com/remix-run/react-router](https://github.com/remix-run/react-router) (admin dashboard)
* **Immer** – MIT License – [https://github.com/immerjs/immer](https://github.com/immerjs/immer)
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
3. Bar Chart Settings Two
4. Bar Chart Settings Three
5. Bar Chart Settings Four
6. Pie Chart Preview
7. Pie Chart Settings One
8. Pie Chart Settings Two
9. Line Chart Types: MultLine/Single
10. Line Chart Settings One
11. Line Chart Settings Two
12. Line Chart Settings Three
13. Scatter Chart Preview
14. Scatter Chart Settings One
15. Scatter Chart Settings Two
16. Radar Chart Preview
17. Radar Chart Settings One
18. Radar Chart Settings Two
19. Gauge Chart Types
20. Gauge Chart Settings One
21. Gauge Chart Settings Two
22. Funnel Chart Types: Horizantal/ Vertical
23. Funnel Chart Settings One
24. Funnel Chart Settings Two
25. Heatmap Chart Preview
26. Heatmap Chart Settings One
27. Heatmap Chart Settings Two
28. Candlestick Chart Types: Candlestick/Hollow
29. Candlestick Chart Types: HLC/OHLC
30. Candlestick Chart Types: Heikin-Aswhi/Line
31. Candlestick Chart Types: Area
32. Candlestick Chart Settings One
33. Candlestick Chart Settings Two
34. Line Chart
35. Bar Chart with Subtitle
36. Pie Chart with Text, Background and Grid line color
37. Rader Chart without Title
38. Doughnut Chart
39. Polar Area Chart



== Changelog ==

= 1.2.2 – 02 December 2026 =
* **New**: Added a Black Friday deal page with live sale prices; the promotional banner and plugin action link now open it.

= 1.2.1 – 17 November 2026 =
* **Update**: Added Black Friday & Cyber Monday (BFCM) promotional banner.


= 1.2.0 – 09 September 2026 =
* Live Data Connecting (Google Sheets & WooCommerce Orders)

= 1.1.9 – 20 August 2026 =
* Fix the JavaScript conflict.

= 1.1.8 – 12 August 2026 =
* Improved the admin dashboard UI.

= 1.1.7 – 18 May 2026 =
* Added New 9 Premium Chart block styles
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

= 1.1.8 – 17 June 2026 =
This version includes improved admin dashboard UI. Please update for the best experience.


= 1.1.7 – 18 May 2026 =
This version includes new premium styles, admin dashboard improvements, and shortcode support. Please update for the best experience.