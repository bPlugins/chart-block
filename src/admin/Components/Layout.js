import { __ } from '@wordpress/i18n';
import { Outlet, Link, useLocation } from 'react-router-dom';

import Header from './DashboardHeader';

const navigation = [
	{ name: __('Welcome', 'chart-block'), href: '/welcome' },
	{ name: __('Demos', 'chart-block'), href: '/demos' },
	{ name: __('Pricing', 'chart-block'), href: '/pricing' },
	{ name: __('Feature Comparison', 'chart-block'), href: '/feature-comparison' },
	{ name: __('Settings', 'chart-block'), href: '/settings' }
];

const Layout = (props) => {
	const location = useLocation();

	return <div className='bPlDashboard bPlDashboardV4'>
		<Header {...props}>
			<nav className='bPlDashboardNav'>
				{navigation
					?.map((item, index) => <Link
						key={index}
						to={item.href}
						className={`navLink ${location.pathname === item.href ? 'active' : ''}`}
					>
						{item.name}
					</Link>)}
			</nav>
		</Header>

		<main className='bPlDashboardMain'>
			<Outlet />
		</main>
	</div>
}
export default Layout;