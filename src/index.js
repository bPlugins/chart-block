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