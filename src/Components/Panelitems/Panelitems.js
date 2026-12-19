import { __, sprintf } from '@wordpress/i18n';
import { __experimentalNumberControl as NumberControl, TextControl, __experimentalSpacer as Spacer, ToggleControl, Dashicon, Button, Tooltip, RangeControl } from '@wordpress/components';
import { updateData } from '../../utils/functions';
import { ColorControl } from '../../../src/utils/bplComponents';
import { closeIcon, copyIcon } from '../../../../bpl-tools/utils/icons';

const Panelitems = ({ attributes, setAttributes, arrKey, index }) => {
  const { options, themeStyle } = attributes;
  const columnBarData = attributes[arrKey];

  // Only apply Pro restrictions for specific themes
  const proThemes = ['themeSeven', 'themeEight'];
  const isProTheme = proThemes.includes(themeStyle);

  //akne scatter data aer radar data ace
  const scatterData = attributes[arrKey];
  const item = scatterData[index];
  const points = item.data || [];
  const axiosData = item.axiosData || [];

  /********scatter/radar Chat********/
  const addChartPoint = ({ type = 'scatter', newPoint, newAxis }) => {
    const updated = [...scatterData];
    const item = { ...updated[index] };
    if (type === 'scatter') {
      item.data = [...item.data, newPoint];
    } else if (type === 'radar') {
      item.data = [...item.data, newPoint];
      item.axiosData = [...item.axiosData, newAxis];
    }
    updated[index] = item;
    setAttributes({ scatterData: updated });
  };

  const duplicatePoint = (pointIndex, type = 'scatter') => {
    const updated = [...scatterData];
    const item = { ...updated[index] };
    const pointToCopy = item.data[pointIndex];

    if (type === 'scatter') {
      item.data = [...item.data.slice(0, pointIndex + 1), { ...pointToCopy }, ...item.data.slice(pointIndex + 1)];
    } else if (type === 'radar') {
      const axisToCopy = item.axiosData[pointIndex]; // radar uses axiosData
      item.axiosData = [...item.axiosData.slice(0, pointIndex + 1), { ...axisToCopy }, ...item.axiosData.slice(pointIndex + 1)];
      item.data = [...item.data.slice(0, pointIndex + 1), { ...pointToCopy }, ...item.data.slice(pointIndex + 1)];
    }

    updated[index] = item;
    setAttributes({ scatterData: updated });
  };

  const removePoint = (pointIndex, type = 'scatter') => {
    const updated = [...scatterData];
    const item = { ...updated[index] }; // copy the selected item

    if (type === 'scatter') {
      // Scatter data remove
      item.data = item.data.filter((_, i) => i !== pointIndex);
    } else if (type === 'radar') {
      // Radar data + axiosData remove
      item.data = item.data.filter((_, i) => i !== pointIndex);
      item.axiosData = item.axiosData.filter((_, i) => i !== pointIndex);
    }
    updated[index] = item;
    setAttributes({ scatterData: updated });
  };
  /********scatter/radar Chat********/

  const gaugeChartData = attributes[arrKey];

  return (
    <>
      {(options?.chartType === 'column' || themeStyle === 'themeTwo' || themeStyle === 'themeSeven' || themeStyle === 'themeEight' || options?.lineChartType === 'simple') && (
        <>
          {isProTheme ? (
            <TextControl
              value={columnBarData?.[index]?.label}
              label={__('Name :', 'chart-block')}
              placeholder="Enter Your Label"
              onChange={(vl) =>
                setAttributes({
                  columnBarData: updateData(columnBarData, vl, index, 'label'),
                })
              }
              __next40pxDefaultSize
              __nextHasNoMarginBottom
            />
          ) : (
            <TextControl
              value={columnBarData?.[index]?.label}
              label={__('Name :', 'chart-block')}
              placeholder="Enter Your Label"
              onChange={(vl) =>
                setAttributes({
                  columnBarData: updateData(columnBarData, vl, index, 'label'),
                })
              }
              __next40pxDefaultSize
              __nextHasNoMarginBottom
            />
          )}
          <Spacer marginTop={4} marginBottom={4} />

          {themeStyle === 'themeEight' && (
            <>
              {isProTheme ? (
                <TextControl
                  label={__('Group :', 'chart-block')}
                  value={columnBarData?.[index]?.group}
                  placeholder="Enter Group Name"
                  onChange={(vl) =>
                    setAttributes({
                      columnBarData: updateData(columnBarData, vl, index, 'group'),
                    })
                  }
                  __next40pxDefaultSize
                  __nextHasNoMarginBottom
                />
              ) : (
                <TextControl
                  label={__('Group :', 'chart-block')}
                  value={columnBarData?.[index]?.group}
                  placeholder="Enter Group Name"
                  onChange={(vl) =>
                    setAttributes({
                      columnBarData: updateData(columnBarData, vl, index, 'group'),
                    })
                  }
                  __next40pxDefaultSize
                  __nextHasNoMarginBottom
                />
              )}
              <Spacer marginTop={4} marginBottom={4} />
            </>
          )}
          {isProTheme ? (
            <NumberControl
              label={__('Value :', 'chart-block')}
              value={columnBarData?.[index]?.value}
              onChange={(vl) =>
                setAttributes({
                  columnBarData: updateData(columnBarData, Number(vl), index, 'value'),
                })
              }
              __next40pxDefaultSize
            />
          ) : (
            <NumberControl
              label={__('Value :', 'chart-block')}
              value={columnBarData?.[index]?.value}
              onChange={(vl) =>
                setAttributes({
                  columnBarData: updateData(columnBarData, Number(vl), index, 'value'),
                })
              }
              __next40pxDefaultSize
            />
          )}
          <Spacer marginTop={4} marginBottom={4} />

          {themeStyle !== 'themeEight' &&
            (isProTheme ? (
              <ColorControl
                label={__('Color :', 'chart-block')}
                value={columnBarData?.[index]?.color}
                onChange={(vl) =>
                  setAttributes({
                    columnBarData: updateData(columnBarData, vl, index, 'color'),
                  })
                }
                __next40pxDefaultSize
                __nextHasNoMarginBottom
              />
            ) : (
              <ColorControl
                className="mt20"
                label={__('Color :', 'chart-block')}
                value={columnBarData?.[index]?.color}
                onChange={(vl) =>
                  setAttributes({
                    columnBarData: updateData(columnBarData, vl, index, 'color'),
                  })
                }
                __next40pxDefaultSize
                __nextHasNoMarginBottom
              />
            ))}
        </>
      )}

      {/* ThemeFour */}
      {themeStyle === 'themeFour' && (
        <>
          <TextControl
            value={scatterData?.[index]?.name}
            label={__('Name :', 'chart-block')}
            placeholder="Enter Your Name"
            onChange={(vl) =>
              setAttributes({
                scatterData: updateData(scatterData, vl, index, 'name'),
              })
            }
            __next40pxDefaultSize
            __nextHasNoMarginBottom
          />
          <Spacer marginTop={5} marginBottom={4} />

          <ToggleControl
            label={__(options?.pointColor === false ? 'Separate Color' : 'SingleColor', 'chart-block')}
            checked={options?.pointColor}
            onChange={(val) =>
              setAttributes({
                options: updateData(options, val, 'pointColor'),
              })
            }
            __nextHasNoMarginBottom
          />
          <Spacer marginTop={4} marginBottom={4} />
          <ToggleControl
            label={__('Bubble Mode', 'chart-block')}
            checked={options?.bubbleMode}
            onChange={(val) =>
              setAttributes({
                options: updateData(options, val, 'bubbleMode'),
              })
            }
            __nextHasNoMarginBottom
          />
          <Spacer marginTop={4} marginBottom={4} />

          {options?.pointColor === true ? (
            points?.map((singleData, pointIndex) => (
              <ColorControl
                key={pointIndex}
                className="mt20"
                label={`${__('Color :', 'chart-block')} ${pointIndex + 1}`}
                value={singleData?.singleColor}
                onChange={(vl) =>
                  setAttributes({
                    scatterData: updateData(scatterData, vl, index, 'data', pointIndex, 'singleColor'),
                  })
                }
              />
            ))
          ) : (
            <ColorControl
              className="mt20"
              label={__('Color :', 'chart-block')}
              value={scatterData?.[index]?.color}
              onChange={(vl) =>
                setAttributes({
                  scatterData: updateData(scatterData, vl, index, 'color'),
                })
              }
            />
          )}
          <Spacer marginTop={4} marginBottom={4} />

          {points?.map((point, pointIndex) => (
            <div key={pointIndex} className="scatterPointControls">
              <Spacer marginTop={4} marginBottom={4} />

              {options?.bubbleMode && (
                <>
                  <RangeControl
                    label={__('Bubble Size :', 'chart-block')}
                    min={1}
                    max={5}
                    step={0.1}
                    value={point.size}
                    onChange={(v) =>
                      setAttributes({
                        scatterData: updateData(scatterData, v, index, 'data', pointIndex, 'size'),
                      })
                    }
                  />
                  <Spacer marginTop={4} marginBottom={4} />
                </>
              )}

              <Spacer marginTop={4} marginBottom={4} />

              <NumberControl
                label={sprintf(/* translators: 1: x-axis label, 2: point number. */ __('%1$s Value %2$s :', 'chart-block'), String(options?.xAxisLabel), String(pointIndex + 1))}
                value={point.x}
                onChange={(v) =>
                  setAttributes({
                    scatterData: updateData(scatterData, v, index, 'data', pointIndex, 'x'),
                  })
                }
              />
              <Spacer marginTop={4} marginBottom={4} />
              <NumberControl
                label={sprintf(/* translators: 1: y-axis label, 2: point number. */ __('%1$s Value %2$s : ', 'chart-block'), String(options?.yAxisLabel), String(pointIndex + 1))}
                value={point.y}
                onChange={(v) =>
                  setAttributes({
                    scatterData: updateData(scatterData, v, index, 'data', pointIndex, 'y'),
                  })
                }
              />
              <Spacer marginTop={4} marginBottom={4} />
              <TextControl
                value={point?.label}
                label={__('Label :', 'chart-block')}
                placeholder="Enter Your Label"
                onChange={(vl) =>
                  setAttributes({
                    scatterData: updateData(scatterData, vl, index, 'data', pointIndex, 'label'),
                  })
                }
                __next40pxDefaultSize
                __nextHasNoMarginBottom
              />
              <Spacer marginTop={5} marginBottom={4} />
              {/* Duplicate / Remove } */}
              <div className="scatter-action-buttons">
                <Tooltip text={__('Duplicate this Point ', 'chart-block')} placement="top" position="top">
                  <Button className="category-duplicate-button" icon={copyIcon} onClick={() => duplicatePoint(pointIndex, 'scatter')}>
                    Duplicate
                  </Button>
                </Tooltip>
                <Tooltip text={__('Remove this Point', 'chart-block')} placement="top" position="top">
                  <Button icon={closeIcon} className="removeDataset" onClick={() => removePoint(pointIndex, 'scatter')}>
                    Remove
                  </Button>
                </Tooltip>
              </div>
              <Spacer marginTop={4} marginBottom={4} />
            </div>
          ))}
          {/* Add Point */}
          <div className="addItem mt10 mb10">
            <Button
              label={__('Add New Point', 'chart-block')}
              onClick={() =>
                addChartPoint({
                  type: 'scatter',
                  newPoint: {
                    x: Math.floor(Math.random() * 60),
                    y: Math.floor(Math.random() * 60),
                    size: 5,
                    label: 'New Label',
                    color: '',
                  },
                })
              }
            >
              <Dashicon icon="plus" />
              {__('Add New Point', 'chart-block')}
            </Button>
          </div>
          <Spacer marginTop={4} marginBottom={4} />
        </>
      )}

      {/******ThemeFive ******/}
      {themeStyle === 'themeFive' && (
        <>
          <TextControl
            label={__('Name :', 'chart-block')}
            value={scatterData?.[index]?.name}
            onChange={(v) =>
              setAttributes({
                scatterData: updateData(scatterData, v, index, 'name'),
              })
            }
          />
          <Spacer marginTop={5} marginBottom={4} />
          <ColorControl
            className="mt20"
            label={`${__('Color :', 'chart-block')}`}
            value={scatterData?.[index]?.color}
            onChange={(vl) =>
              setAttributes({
                scatterData: updateData(scatterData, vl, index, 'color'),
              })
            }
          />
          <Spacer marginTop={5} marginBottom={4} />
          {points?.map((data, radarIndex) => {
            const axisName = axiosData?.[radarIndex]?.axis || '';
            return (
              <>
                <TextControl
                  label={__('Axis Name :', 'chart-block')}
                  value={axisName}
                  onChange={(v) =>
                    setAttributes({
                      scatterData: updateData(scatterData, v, index, 'axiosData', radarIndex, 'axis'),
                    })
                  }
                />
                <NumberControl
                  value={data?.value}
                  label={__('Value :', 'chart-block')}
                  onChange={(vl) =>
                    setAttributes({
                      scatterData: updateData(scatterData, vl, index, 'data', radarIndex, 'value'),
                    })
                  }
                  __next40pxDefaultSize
                  __nextHasNoMarginBottom
                />
                <Spacer marginTop={4} marginBottom={4} />
                {/* Duplicate / Remove } */}
                <div key={radarIndex} className="scatterPointControls">
                  <div className="scatter-action-buttons">
                    <Tooltip text={__('Duplicate this Point ', 'chart-block')} placement="top" position="top">
                      <Button className="category-duplicate-button" icon={copyIcon} onClick={() => duplicatePoint(radarIndex, 'radar')}>
                        Duplicate
                      </Button>
                    </Tooltip>
                    <Tooltip text={__('Remove this Point', 'chart-block')} placement="top" position="top">
                      <Button icon={closeIcon} className="removeDataset" onClick={() => removePoint(radarIndex, 'radar')}>
                        Remove
                      </Button>
                    </Tooltip>
                  </div>
                </div>
                <Spacer marginTop={4} marginBottom={4} />
              </>
            );
          })}

          {/* Add Point */}
          <div className="addItem mt10 mb10">
            <Button
              label={__('Add New Axios', 'chart-block')}
              onClick={() =>
                addChartPoint({
                  type: 'radar',
                  newPoint: {
                    value: Math.floor(Math.random() * 60),
                  },
                  newAxis: { axis: 'New Axis' },
                })
              }
            >
              <Dashicon icon="plus" />
              {__('Add New Axios', 'chart-block')}
            </Button>
          </div>
          <Spacer marginTop={5} marginBottom={4} />
        </>
      )}

      {/******ThemeSix ******/}
      {themeStyle === 'themeSix' && (
        <>
          <div className="threshold-settings-wrapper" style={{ marginBottom: '20px' }}>
            {/* Label Input */}
            <TextControl
              label={__('Label', 'chart-block')}
              value={gaugeChartData?.[index]?.label}
              onChange={(val) =>
                setAttributes({
                  gaugeChartData: updateData(gaugeChartData, val, index, 'label'),
                })
              }
              __next40pxDefaultSize
              __nextHasNoMarginBottom
            />
            <Spacer marginTop={4} marginBottom={4} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <TextControl
                type="number"
                label={__('Min Value', 'chart-block')}
                value={gaugeChartData?.[index]?.min}
                onChange={(val) =>
                  setAttributes({
                    gaugeChartData: updateData(gaugeChartData, parseFloat(val), index, 'min'),
                  })
                }
                __next40pxDefaultSize
                __nextHasNoMarginBottom
              />
              <Spacer marginTop={4} marginBottom={4} />
              <TextControl
                type="number"
                label={__('Max Value', 'chart-block')}
                value={gaugeChartData?.[index]?.max}
                onChange={(val) =>
                  setAttributes({
                    gaugeChartData: updateData(gaugeChartData, parseFloat(val), index, 'max'),
                  })
                }
                __next40pxDefaultSize
                __nextHasNoMarginBottom
              />
            </div>
            <Spacer marginTop={4} marginBottom={4} />
            {/* Color Picker / Palette */}
            <ColorControl
              label={__('Color', 'chart-block')}
              value={gaugeChartData?.[index]?.color}
              onChange={(val) =>
                setAttributes({
                  gaugeChartData: updateData(gaugeChartData, val, index, 'color'),
                })
              }
              __next40pxDefaultSize
              __nextHasNoMarginBottom
            />
          </div>
        </>
      )}
    </>
  );
};

export default Panelitems;
