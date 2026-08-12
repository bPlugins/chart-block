import { __ } from '@wordpress/i18n';
import { PanelBody, __experimentalSpacer as Spacer, RangeControl } from '@wordpress/components';
import { updateData } from '../../../../../utils/functions';
import { ColorControl, SolidBackground, Typography } from '../../../../../../src/utils/bplComponents';

const StackedChartStyle = ({ attributes, setAttributes }) => {
  const { styles, options } = attributes;
  return (
    <>
      <PanelBody className="bPlPanelBody" title={__('Stack Chart Styles', 'chart-block')} initialOpen={true}>
        <SolidBackground
          label={__('Bg Color :', 'chart-block')}
          value={styles?.backgroundColor}
          onChange={(bg) => {
            setAttributes({
              styles: updateData(styles, bg, 'backgroundColor'),
            });
          }}
        />
        <Spacer marginTop={4} marginBottom={4} />
        {options?.groupChartTitleShow && (
          <>
            <ColorControl
              label={__('Title Color :', 'chart-block')}
              value={styles?.titleColor}
              onChange={(bg) => {
                setAttributes({
                  styles: updateData(styles, bg, 'titleColor'),
                });
              }}
            />
            <Spacer marginTop={4} marginBottom={4} />
            <Typography
              label={__('Title Typography :', 'chart-block')}
              defaults={{
                fontFamily: 'Manrope',
                fontCategory: 'sans-serif',
                fontWeight: 600,
                fontSize: { desktop: 32, tablet: 18, mobile: 16 },
              }}
              value={styles?.titleTypo}
              onChange={(vl) =>
                setAttributes({
                  styles: updateData(styles, vl, 'titleTypo'),
                })
              }
            />
          </>
        )}

        <Spacer marginTop={4} marginBottom={4} />
        {options?.groupSubTitleShow && (
          <>
            <ColorControl
              label={__('Sub Title Color :', 'chart-block')}
              value={styles?.groupSubTitleColor}
              onChange={(bg) => {
                setAttributes({
                  styles: updateData(styles, bg, 'groupSubTitleColor'),
                });
              }}
            />
            <Spacer marginTop={4} marginBottom={4} />
            <Typography
              label={__('Sub Title Typography :', 'chart-block')}
              defaults={{
                fontFamily: 'Manrope',
                fontCategory: 'sans-serif',
                fontWeight: 400,
                fontSize: { desktop: 15, tablet: 16, mobile: 17 },
              }}
              value={styles?.groupSubTitleTypo}
              onChange={(vl) =>
                setAttributes({
                  styles: updateData(styles, vl, 'groupSubTitleTypo'),
                })
              }
            />
          </>
        )}

        <Spacer marginTop={4} marginBottom={4} />
        <ColorControl
          label={__('Label Color :', 'chart-block')}
          value={styles?.gridLabelColor}
          onChange={(bg) => {
            setAttributes({
              styles: updateData(styles, bg, 'gridLabelColor'),
            });
          }}
        />
        <Spacer marginTop={4} marginBottom={4} />
        <Typography
          label={__('Label Typography :', 'chart-block')}
          defaults={{
            fontFamily: 'Manrope',
            fontCategory: 'sans-serif',
            fontWeight: 400,
            fontSize: { desktop: 15, tablet: 16, mobile: 17 },
          }}
          value={styles?.gridLabelTypo}
          onChange={(vl) =>
            setAttributes({
              styles: updateData(styles, vl, 'gridLabelTypo'),
            })
          }
        />
        <Spacer marginTop={4} marginBottom={4} />

        <ColorControl
          label={__('Axis Line Color :', 'chart-block')}
          value={styles?.groupAxisLineColor}
          onChange={(bg) => {
            setAttributes({
              styles: updateData(styles, bg, 'groupAxisLineColor'),
            });
          }}
        />
        <Spacer marginTop={4} marginBottom={4} />
        <ColorControl
          label={__('Grid Line Color :', 'chart-block')}
          value={styles?.groupGridLineColor}
          onChange={(bg) => {
            setAttributes({
              styles: updateData(styles, bg, 'groupGridLineColor'),
            });
          }}
        />
        <Spacer marginTop={4} marginBottom={4} />

        <RangeControl
          label={__('Radius :', 'chart-block')}
          value={options?.stackBorderRadius || 0}
          min={0}
          max={100}
          onChange={(val) =>
            setAttributes({
              options: updateData(options, val, 'stackBorderRadius'),
            })
          }
          __next40pxDefaultSize
        />
        <Spacer marginTop={4} marginBottom={4} />
      </PanelBody>
    </>
  );
};

export default StackedChartStyle;
