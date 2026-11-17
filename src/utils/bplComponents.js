/**
 * Slim re-export of the bpl-tools controls used by Chart Block.
 *
 * Importing the full `bpl-tools/Components` barrel also pulls in IconLibrary and
 * IconControl, which statically import ~3.4MB of icon data
 * (font-awesome.json, bootstrap.json, lucidicons.json). Those modules import
 * their own stylesheets, so webpack cannot tree-shake them out of the barrel and
 * the whole icon set ends up inside build/index.js.
 *
 * Chart Block does not use the icon pickers, so the controls it does use are
 * re-exported directly here. The barrel's shared stylesheet is imported first so
 * the CSS output keeps the same content and order as before.
 */
import '../../../bpl-tools/Components/style.scss';

export { default as Background } from '../../../bpl-tools/Components/Background/Background';
export { ColorControl, HexColorControl } from '../../../bpl-tools/Components/ColorControl/ColorControl';
export { default as Device } from '../../../bpl-tools/Components/Device/Device';
export { default as ItemsPanel } from '../../../bpl-tools/Components/ItemsPanel/ItemsPanel';
export { default as Label } from '../../../bpl-tools/Components/Label/Label';
export { default as Notice } from '../../../bpl-tools/Components/Notice';
export { default as SolidBackground } from '../../../bpl-tools/Components/SolidBackground/SolidBackground';
export { default as Typography } from '../../../bpl-tools/Components/Typography/Typography';
