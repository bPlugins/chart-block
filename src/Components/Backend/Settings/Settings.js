import { __ } from '@wordpress/i18n';
import { InspectorControls, BlockControls, AlignmentToolbar } from '@wordpress/block-editor';
import { TabPanel } from '@wordpress/components';
import { generalStyleTabs, themePreview } from '../../../utils/options';
import { tabController } from '../../../../../bpl-tools/utils/functions';
import General from './General/General';
import Style from './Style/Style';
import BplBlockPreview from '../../Backend/Settings/BlockPreview/BplBlockPreview';
import { updateStyle } from '../../../utils/functions';
import { allStyles } from '../../../utils/themeStyle';
import AdvertiseCard from '../../../../../bpl-tools/ProControls/AdvertiseCard';
import { pricingUrl } from '../../../utils/data';

const Settings = ({ attributes, setAttributes, activeIndex, device }) => {
  const { themeStyle, alignment } = attributes;

  return (
    <>
      <InspectorControls>
        {/* my Code Start */}

        <TabPanel
          className="bPlTabPanel wp-block-bpbcb-b-chart"
          activeClass="activeTab"
          tabs={themeStyle === 'themeTen' ? generalStyleTabs.filter((tab) => tab.name !== 'style') : generalStyleTabs}
          onSelect={tabController}
        >
          {(tab) => (
            <>
              {'general' === tab.name && <General attributes={attributes} setAttributes={setAttributes} activeIndex={activeIndex} device={device} />}
              
              {'style' === tab.name && themeStyle !== 'themeTen' && <Style attributes={attributes} setAttributes={setAttributes} device={device} />}
            </>
          )}
        </TabPanel>
        <AdvertiseCard planLink={pricingUrl} />
        {/* my Code End */}
      </InspectorControls>

      <BlockControls>
        {themeStyle === 'themeTen' && (
          <AlignmentToolbar
            value={alignment}
            onChange={(val) => setAttributes({ alignment: val })}
            describedBy={__('Chart Alignment', 'chart-block')}
            alignmentControls={[
              { title: __('Chart in left', 'chart-block'), align: 'left', icon: 'align-left' },
              { title: __('Chart in center', 'chart-block'), align: 'center', icon: 'align-center' },
              { title: __('Chart in right', 'chart-block'), align: 'right', icon: 'align-right' },
            ]}
          />
        )}

        <BplBlockPreview options={themePreview} value={themeStyle} onChange={(val) => updateStyle(val, attributes, setAttributes, allStyles)} />
      </BlockControls>
    </>
  );
};
export default Settings;
