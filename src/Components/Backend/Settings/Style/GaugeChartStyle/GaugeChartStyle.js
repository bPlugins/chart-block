import { __ } from '@wordpress/i18n';
import { PanelBody, __experimentalSpacer as Spacer } from '@wordpress/components';
import { ColorControl, SolidBackground, Typography } from '../../../../../../../bpl-tools/Components';
import { updateData } from '../../../../../utils/functions';

const GaugeChartStyle = ({ attributes, setAttributes }) => {
  const { styles, options } = attributes;

  return (
    <>
      <PanelBody className="bPlPanelBody" title={__('Gauge Chart Styles', 'chart-block')} initialOpen={true}>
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
          label={__('Legend Value Color :', 'chart-block')}
          value={styles?.legendValueColor}
          onChange={(bg) => {
            setAttributes({
              styles: updateData(styles, bg, 'legendValueColor'),
            });
          }}
        />
        <Spacer marginTop={4} marginBottom={4} />
        <Typography
          label={__('Legend Value Typography :', 'chart-block')}
          defaults={{
            fontFamily: 'Manrope',
            fontCategory: 'sans-serif',
            fontWeight: 400,
            fontSize: { desktop: 15, tablet: 16, mobile: 17 },
          }}
          value={styles?.legendValueTypo}
          onChange={(vl) =>
            setAttributes({
              styles: updateData(styles, vl, 'legendValueTypo'),
            })
          }
        />
        <Spacer marginTop={4} marginBottom={4} />
        <ColorControl
          label={__('Legend Text Color :', 'chart-block')}
          value={styles?.legendLabelColor}
          onChange={(bg) => {
            setAttributes({
              styles: updateData(styles, bg, 'legendLabelColor'),
            });
          }}
        />
        <Spacer marginTop={4} marginBottom={4} />
        <Typography
          label={__('Legend Text Typography :', 'chart-block')}
          defaults={{
            fontFamily: 'Manrope',
            fontCategory: 'sans-serif',
            fontWeight: 400,
            fontSize: { desktop: 15, tablet: 16, mobile: 17 },
          }}
          value={styles?.legendLabelTypo}
          onChange={(vl) =>
            setAttributes({
              styles: updateData(styles, vl, 'legendLabelTypo'),
            })
          }
        />
        <Spacer marginTop={4} marginBottom={4} />

        <Typography
          label={__('Actual Value Typography :', 'chart-block')}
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
          label={__('Actual Value Color :', 'chart-block')}
          value={styles?.valueColor}
          onChange={(bg) => {
            setAttributes({
              styles: updateData(styles, bg, 'valueColor'),
            });
          }}
        />
        <Spacer marginTop={4} marginBottom={4} />
      </PanelBody>
    </>
  );
};

export default GaugeChartStyle;
