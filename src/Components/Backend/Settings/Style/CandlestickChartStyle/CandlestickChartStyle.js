import { __ } from '@wordpress/i18n';
import { PanelBody, __experimentalSpacer as Spacer } from '@wordpress/components';
import { ColorControl, SolidBackground, Typography } from '../../../../../../../bpl-tools/Components';
import { updateData } from '../../../../../utils/functions';

const CandlestickChartStyle = ({ attributes, setAttributes }) => {
  const { styles, options } = attributes;
  return (
    <>
      <PanelBody title={__('Candlestick Style', 'b-chart')}>
        <SolidBackground
          label={__('Bg Color :', 'b-chart')}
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
              label={__('Title Color :', 'b-chart')}
              value={styles?.titleColor}
              onChange={(bg) => {
                setAttributes({
                  styles: updateData(styles, bg, 'titleColor'),
                });
              }}
            />
            <Spacer marginTop={4} marginBottom={4} />
            <Typography
              label={__('Title Typography :', 'b-chart')}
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

        {options?.groupSubTitleShow && (
          <>
            <ColorControl
              label={__('Sub Title Color :', 'b-chart')}
              value={styles?.groupSubTitleColor}
              onChange={(bg) => {
                setAttributes({
                  styles: updateData(styles, bg, 'groupSubTitleColor'),
                });
              }}
            />
            <Spacer marginTop={4} marginBottom={4} />
            <Typography
              label={__('Sub Title Typography :', 'b-chart')}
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
            <Spacer marginTop={4} marginBottom={4} />
          </>
        )}
        <Spacer marginTop={4} marginBottom={4} />
        <ColorControl
          label={__('Grid Line Color :', 'b-chart')}
          value={styles?.gridColor}
          onChange={(bg) => {
            setAttributes({
              styles: updateData(styles, bg, 'gridColor'),
            });
          }}
        />
        <Spacer marginTop={4} marginBottom={4} />
        <ColorControl
          label={__('Axis Text Color :', 'b-chart')}
          value={styles?.candlestickLabelColor}
          onChange={(bg) => {
            setAttributes({
              styles: updateData(styles, bg, 'candlestickLabelColor'),
            });
          }}
        />
        <Spacer marginTop={4} marginBottom={4} />
        <SolidBackground
          label={__('Stat Bg Color :', 'b-chart')}
          value={styles?.statBgColor}
          onChange={(bg) => {
            setAttributes({
              styles: updateData(styles, bg, 'statBgColor'),
            });
          }}
        />
        <Spacer marginTop={4} marginBottom={4} />
        <ColorControl
          label={__('Stat Text Color :', 'b-chart')}
          value={styles?.statTextColor}
          onChange={(bg) => {
            setAttributes({
              styles: updateData(styles, bg, 'statTextColor'),
            });
          }}
        />
        <Spacer marginTop={4} marginBottom={4} />
        <Typography
          label={__('Stat Typography :', 'b-chart')}
          defaults={{
            fontFamily: 'Manrope',
            fontCategory: 'sans-serif',
            fontWeight: 400,
            fontSize: { desktop: 14, tablet: 14, mobile: 14 },
          }}
          value={styles?.statTextTypo}
          onChange={(vl) =>
            setAttributes({
              styles: updateData(styles, vl, 'statTextTypo'),
            })
          }
        />
        <Spacer marginTop={4} marginBottom={4} />
        <Typography
          label={__('Stat Value Typography :', 'b-chart')}
          defaults={{
            fontFamily: 'Manrope',
            fontCategory: 'sans-serif',
            fontWeight: 400,
            fontSize: { desktop: 15, tablet: 15, mobile: 15 },
          }}
          value={styles?.statValueTypo}
          onChange={(vl) =>
            setAttributes({
              styles: updateData(styles, vl, 'statValueTypo'),
            })
          }
        />
      </PanelBody>
    </>
  );
};

export default CandlestickChartStyle;
