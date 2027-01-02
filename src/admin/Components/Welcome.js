import { withSelect } from '@wordpress/data';
import { createInterpolateElement } from '@wordpress/element';
import { __, sprintf } from '@wordpress/i18n';
import Button from '../../../../bpl-tools/Components/Button/Button';
import Changelog from '../../../../bpl-tools/Admin/Welcome/Changelog';
import ProAds from '../../../../bpl-tools/Admin/Welcome/ProAds';
import ChartTypesCard from './ChartTypesCard';
import GettingStartedTabs from './GettingStartedTabs';
import supportThumbnail from '../../../../bpl-tools/Admin/assets/image/support.png';


const PlusIcon = () => <svg viewBox='0 0 24 24' width={15} height={15} fill='none' stroke='currentColor' strokeWidth={2.4} strokeLinecap='round' strokeLinejoin='round'>
    <line x1='12' y1='5' x2='12' y2='19' />
    <line x1='5' y1='12' x2='19' y2='12' />
</svg>;
const ArrowRightIcon = () => <svg viewBox='0 0 24 24' width={13} height={13} fill='none' stroke='currentColor' strokeWidth={2.5} strokeLinecap='round' strokeLinejoin='round'>
    <line x1='5' y1='12' x2='19' y2='12' />
    <polyline points='12 5 19 12 12 19' />
</svg>;
const GridIcon = () => <svg viewBox='0 0 24 24' width={14} height={14} fill='none' stroke='currentColor' strokeWidth={2} strokeLinecap='round' strokeLinejoin='round'>
    <rect x='3' y='3' width='7' height='7' rx='1' />
    <rect x='14' y='3' width='7' height='7' rx='1' />
    <rect x='3' y='14' width='7' height='7' rx='1' />
    <rect x='14' y='14' width='7' height='7' rx='1' />
</svg>;

const FACEBOOK_ICON = <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 292 512' fill='#1877F2' width={18} height={18}>
    <path d='m66 299.3v212.7h116v-212.7h86.5l18-97.8h-104.5v-34.6c0-51.7 20.3-71.5 72.7-71.5 16.3 0 29.4 0.4 37 1.2v-88.7c-14.3-3.9-49.3-7.9-69.5-7.9-106.9 0-156.2 50.5-156.2 159.4v42.1h-66v97.8z' />
</svg>;

/**
 * Default `helpItems` factory — used when the consumer doesn't pass its own.
 * Mirrors the four CTAs every bPlugins V4 dashboard ships with.
 */
const defaultHelpItems = ({ slug, name = __('this plugin', 'chart-block') }) => [
    {
        title: __('Need any Assistance?', 'chart-block'),
        description: __('Our Expert Support Team is always ready to help you out promptly.', 'chart-block'),
        link: 'https://bplugins.com/support',
        linkText: __('Contact Support', 'chart-block'),
        image: supportThumbnail
    },
    {
        titleIcon: FACEBOOK_ICON,
        title: __('Join Our Community', 'chart-block'),
        description: __('Get tutorials, plugin updates, feature announcements, and support from other WordPress users.', 'chart-block'),
        link: 'https://facebook.com/groups/1828495198556137',
        linkText: __('Join Now →', 'chart-block')
    },
    {
        title: __('Request A Feature', 'chart-block'),
        description: sprintf(/* translators: %s: plugin name. */ __('Have an idea that would make %s even better? Let us know — we love hearing from you.', 'chart-block'), name),
        link: 'https://bplugins.com/support/',
        linkText: __('Submit Request →', 'chart-block')
    },
    {
        title: sprintf(/* translators: %s: plugin name. */ __('Loving %s? ⭐', 'chart-block'), name),
        description: __("We're a small team pouring our heart into this plugin — your honest review keeps us going and helps other WordPress creators discover it. It only takes 30 seconds, and it means the world to us. 🙏", 'chart-block'),
        link: slug ? `https://wordpress.org/support/plugin/${slug}/reviews/#new-post` : '',
        linkText: __('Leave a Review', 'chart-block')
    }
];

/**
 * Welcome (V4 sharp-edge dashboard hero)
 *
 * Layout: Getting Started tabs + Welcome card hero row, a Chart Types row,
 * Changelog + ProAds row, and four help cards along the bottom. Same layout the
 * Pricing Table dashboard ships, with the blocks row replaced by chart types.
 */
const Welcome = (props) => {
    const {
        name,
        version,
        slug,
        media,
        pages,
        chartTypes,
        startButton,
        primaryCtaLabel = __('Get Started', 'chart-block'),
        tagline,
        layouts,
        layoutsLabel = __('Layouts', 'chart-block'),
        gettingStartedTabs,
        helpItems,
        children,
        currentUser
    } = props;

    const { thumbnail, svg: BannerArt } = media || {};

    const firstName = currentUser?.name ? currentUser.name.split(/\s+/)[0] : '';

    const resolvedTagline = (() => {
        const fallback = sprintf(/* translators: %s: plugin name. */ __('Build faster in WordPress with %s — no code required.', 'chart-block'), name || __('this plugin', 'chart-block'));
        const template = tagline || fallback;
        return template.replace('{firstName}', firstName);
    })();

    const resolvedHelpItems = helpItems || defaultHelpItems({ slug, name });

    return <div className='bcDashWelcomeLayout bcDashWelcomeLayoutV3'>
        <div className='bcDashHeroRow'>
            <GettingStartedTabs pages={pages} tabs={gettingStartedTabs} />

            <div className='bcDashWelcomeCard bPlDashboardCard'>
                <div className='bcDashWelcomeCardBody'>
                    <div className='bcDashWelcomeStatusRow'>
                        <span className='bcDashWelcomeStatus'>
                            <span className='bcDashWelcomeStatusDot' aria-hidden='true' />
                            {__('Plugin active', 'chart-block')}
                        </span>

                        <span className='bcDashWelcomePlan isFree'>
                            {__('Free Plan', 'chart-block')}
                        </span>

                        {version && <span className='bcDashWelcomeVer'>v{version}</span>}
                    </div>

                    {name && <h2>{sprintf(/* translators: %s: plugin name. */ __('Welcome to %s', 'chart-block'), name)}</h2>}

                    <p className='bcDashWelcomeTagline'>
                        {firstName ? <>{createInterpolateElement(__('Hi <name />,', 'chart-block'), { name: <strong>{firstName}</strong> })} {resolvedTagline}</> : resolvedTagline}
                    </p>

                    {(BannerArt || thumbnail) && <div className='bcDashWelcomeBanner'>
                        {BannerArt
                            ? <BannerArt className='bcDashWelcomeBannerArt' role='img' aria-label={name} />
                            : <img src={thumbnail} alt={name} />}
                    </div>}

                    {layouts?.length > 0 && <div className='bcDashWelcomeFormats'>
                        <span className='bcDashWelcomeFormatsLabel'>{layoutsLabel}</span>
                        {layouts.map((f) => <span key={f} className='bcDashWelcomeFormat'>{f}</span>)}
                    </div>}

                    <div className='bcDashWelcomeButtons'>
                        {startButton?.url && startButton?.label && <Button
                            className='bcDashWelcomeBtn bcDashWelcomeBtnPrimary'
                            href={startButton.url}
                            target='_blank'
                            rel='noopener noreferrer'
                        >
                            <PlusIcon />
                            {primaryCtaLabel}
                        </Button>}

                        <Button className='bcDashWelcomeBtn bcDashWelcomeBtnSecondary' href='#/demos'>
                            <GridIcon />
                            {__('View Demos', 'chart-block')}
                        </Button>

                        <a className='bcDashWelcomeBtnGhost' href='#pricing'>
                            {__('Upgrade to Pro', 'chart-block')}
                            <ArrowRightIcon />
                        </a>
                    </div>
                </div>
            </div>
        </div>

        <div className='bcDashExtraRow'>
            <ChartTypesCard chartTypes={chartTypes} seeAllLink='#/demos' />
            {children}
        </div>

        <div className='bcDashContentRow'>
            <Changelog {...props} />
            <ProAds {...props} />
        </div>

        <div className='bcDashHelpRow'>
            {resolvedHelpItems.map((item, index) => item.link && <div key={index} className='bcDashHelpCard bPlDashboardCard'>
                {item.image && <figure>
                    <img src={item.image} alt={item.title} />
                </figure>}

                <h4>{item.title} {item.titleIcon}</h4>

                <p>{item.description}</p>

                <Button href={item.link} target='_blank' rel='noopener noreferrer'>{item.linkText}</Button>
            </div>)}
        </div>
    </div>;
};

export default withSelect((select) => {
    // `core` is only registered when the core-data store is enqueued; guard so the
    // dashboard still renders (without the greeting) if it ever isn't.
    const core = select('core');
    return {
        site: core?.getSite?.(),
        currentUser: core?.getCurrentUser?.()
    };
})(Welcome);
