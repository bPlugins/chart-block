import { __ } from '@wordpress/i18n';
import { PanelBody, RangeControl, __experimentalSpacer as Spacer } from '@wordpress/components';
import { ColorControl, SolidBackground, Typography } from '../../../../../../../bpl-tools/Components';
import { updateData } from '../../../../../../../bpl-tools/utils/functions';

const BarChartStyle = ({ attributes, setAttributes }) => {
  const { styles, options } = attributes;
  return (
    <>
      <PanelBody className="bPlPanelBody" title={__('Bar Chart Styles', 'chart-block')} initialOpen={false}>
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
        {options?.chartTitleShow && (
          <>
            <ColorControl
              label={__('Heading Title Color :', 'chart-block')}
              value={styles?.titleColor}
              onChange={(bg) => {
                setAttributes({
                  styles: updateData(styles, bg, 'titleColor'),
                });
              }}
            />
            <Spacer marginTop={4} marginBottom={4} />
            <Typography
              label={__('Heading Title Typography :', 'chart-block')}
              defaults={{
                fontFamily: 'Manrope',
                fontCategory: 'sans-serif',
                fontWeight: 600,
                fontSize: { desktop: 20, tablet: 18, mobile: 16 },
              }}
              value={styles?.titleTypo}
              onChange={(vl) =>
                setAttributes({
                  styles: updateData(styles, vl, 'titleTypo'),
                })
              }
            />
            <Spacer marginTop={4} marginBottom={4} />
          </>
        )}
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
          label={__('Grid Line Color :', 'chart-block')}
          value={styles?.gridColor}
          onChange={(bg) => {
            setAttributes({
              styles: updateData(styles, bg, 'gridColor'),
            });
          }}
        />
        <Spacer marginTop={4} marginBottom={4} />
        <ColorControl
          label={__('Axis line Color :', 'chart-block')}
          value={styles?.axisLineColor}
          onChange={(bg) => {
            setAttributes({
              styles: updateData(styles, bg, 'axisLineColor'),
            });
          }}
        />
        <Spacer marginTop={4} marginBottom={4} />
        <ColorControl
          label={__('Axis Color :', 'chart-block')}
          value={styles?.valueColor}
          onChange={(bg) => {
            setAttributes({
              styles: updateData(styles, bg, 'valueColor'),
            });
          }}
        />
        <Spacer marginTop={4} marginBottom={4} />
        <Typography
          label={__('Axis Typography :', 'chart-block')}
          defaults={{
            fontFamily: 'Manrope',
            fontCategory: 'sans-serif',
            fontWeight: 400,
            fontSize: { desktop: 14, tablet: 14, mobile: 12 },
          }}
          value={styles?.valueTypo}
          onChange={(vl) =>
            setAttributes({
              styles: updateData(styles, vl, 'valueTypo'),
            })
          }
        />
        <Spacer marginTop={4} marginBottom={4} />
        <ColorControl
          label={__('Text Color :', 'chart-block')}
          value={styles?.textColor}
          onChange={(bg) => {
            setAttributes({
              styles: updateData(styles, bg, 'textColor'),
            });
          }}
        />
        <Spacer marginTop={4} marginBottom={4} />
        <Typography
          label={__('Text Typography :', 'chart-block')}
          defaults={{
            fontFamily: 'Manrope',
            fontCategory: 'sans-serif',
            fontWeight: 400,
            fontSize: { desktop: 14, tablet: 14, mobile: 14 },
          }}
          value={styles?.textTypo}
          onChange={(vl) =>
            setAttributes({
              styles: updateData(styles, vl, 'textTypo'),
            })
          }
        />
        <Spacer marginTop={4} marginBottom={4} />

        <RangeControl
          label={__('Radius :', 'chart-block')}
          value={options?.borderRadius || 0}
          min={0}
          max={100}
          onChange={(val) =>
            setAttributes({
              options: updateData(options, val, 'borderRadius'),
            })
          }
          __next40pxDefaultSize
        />
      </PanelBody>
    </>
  );
};

export default BarChartStyle;
