import { __ } from '@wordpress/i18n';

import Button from '../../../../../bpl-tools/Components/Button/Button';
import '../../../../../bpl-tools/ProControls/AdvertiseCard/style.scss';

/**
 * "Go for Pro Plan" card at the end of the block sidebar: the free side of bpl-tools'
 * ProControls/AdvertiseCard (same markup, classes and styles), without its isPremium support card.
 */
const AdvertiseCard = ({ className = '', planLink = 'https://bplugins.com/pricing/' }) => <div className={`bPlAdvertiseCard ${className} getPro bcb-getPro`}>
	<div className='badge bcb-badge'>{__('Recommended', 'chart-block')}</div>

	<h4>{__('Go for Pro Plan', 'chart-block')}</h4>
	<p>{__('More chart options, controls and styles in Chart Block Pro.', 'chart-block')}</p>

	<Button variant='primary' href={planLink} target='_blank' rel='noopener noreferrer'>
		{__('Get Pro Access', 'chart-block')}
	</Button>
</div>;
export default AdvertiseCard;
