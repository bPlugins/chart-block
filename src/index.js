// Must run first: sets bpl-tools' Google Fonts switch from the "Load Google Fonts" setting.
import './utils/googleFonts';
import { registerBlockType } from '@wordpress/blocks';

import './editor.scss';
import metadata from './block.json';
import Edit from './Components/Backend/Edit';
import { chartIcon } from './utils/icons';

registerBlockType(metadata, {
	icon: chartIcon,

	edit: Edit,

	save: () => null
});