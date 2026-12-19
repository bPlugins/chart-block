import { __ } from '@wordpress/i18n';

import HeaderBase from '../../../../bpl-tools/Admin/Header/Base';
import Button from '../../../../bpl-tools/Components/Button/Button';
import { upgradeProIcon } from '../../../../bpl-tools/Admin/utils/icons';

/**
 * Dashboard header of the free plugin: the same markup as bpl-tools' Admin/Header/Free, with only
 * the "Upgrade Pro" button to the Pricing tab. (bpl-tools' Header picks Pro buttons from
 * isPremium, and its Free header also has an "Our Plugins" link; neither can show in this plugin.)
 */
const DashboardHeader = (props) => <HeaderBase {...props} buttons={<Button className='upgrade' href='#pricing'>
	{upgradeProIcon}
	{__('Upgrade Pro', 'chart-block')}
</Button>} />;
export default DashboardHeader;
