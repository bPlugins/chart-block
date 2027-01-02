import { __, sprintf } from '@wordpress/i18n';
import { Button, Dashicon, PanelBody, PanelRow, __experimentalSpacer as Spacer, TextControl, Tooltip, __experimentalNumberControl as NumberControl } from '@wordpress/components';
import { copyIcon } from '../../../../../../../bpl-tools/utils/icons';
import { updateData } from '../../../../../utils/functions';
import { ColorControl, Label, Notice } from '../../../../../../src/utils/bplComponents';
import FileUploadUtility from '../../../../Common/FileUploadUtility';
import DownloadButton from '../../../../../utils/download/DownloadButton';

const DEFAULT_SERIES_COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];
const smartSplit = (line) => {
  const result = [];
  let current = '';
  let insideQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      insideQuotes = !insideQuotes;
    }
    if (char === ',' && !insideQuotes) {
      result.push(current.trim().replace(/^"|"$/g, ''));
      current = '';
      continue;
    }
    current += char;
  }

  result.push(current.trim().replace(/^"|"$/g, ''));
  return result;
};

const CommonData = ({ attributes, setAttributes }) => {
  const { themeStyle, categories = [], series = [], dataPoints = [], options = {} } = attributes;

  const addNewCategory = () => {
    const newId = 'category-' + Date.now();
    const newOrder = categories.length + 1;

    const newCategories = [
      ...categories,
      {
        id: newId,
        name: 'New Label',
        order: newOrder,
      },
    ];

    // Add data points for all series for the new category with default value of 0
    const newDataPoints = [...dataPoints];
    series?.forEach((ser, index) => {
      newDataPoints.push({
        category_id: newId,
        series_id: ser.id,
        // value: 0,
        value: (index + 1) * 10,
      });
    });

    setAttributes({
      categories: newCategories,
      dataPoints: newDataPoints,
    });
  };
  const updateCategory = (index, field, value) => {
    const newCategories = [...categories];
    newCategories[index] = {
      ...newCategories[index],
      [field]: value,
    };
    setAttributes({ categories: newCategories });
  };
  const removeCategory = (categoryId) => {
    // Remove the category
    const newCategories = categories.filter((c) => c.id !== categoryId);

    // Remove all data points for this category
    const newDataPoints = dataPoints.filter((d) => d.category_id !== categoryId);

    setAttributes({
      categories: newCategories,
      dataPoints: newDataPoints,
    });
  };

  const duplicateCategory = (categoryId) => {
    const index = categories.findIndex((c) => c.id === categoryId);
    if (index === -1) return;

    const categoryToDuplicate = categories[index];
    const newId = 'category-' + Date.now();

    // insert just after the original
    const newCategories = [
      ...categories.slice(0, index + 1),
      {
        id: newId,
        name: categoryToDuplicate.name,
        order: categoryToDuplicate.order + 1,
      },
      ...categories.slice(index + 1),
    ].map((cat, i) => ({
      ...cat,
      order: i + 1,
    }));

    // Duplicate data points
    const newDataPoints = [...dataPoints];
    series.forEach((ser) => {
      const originalValue = getDataPointValue(categoryId, ser.id);
      newDataPoints.push({
        category_id: newId,
        series_id: ser.id,
        value: originalValue,
      });
    });
    setAttributes({
      categories: newCategories,
      dataPoints: newDataPoints,
    });
  };

  const sortedCategories = [...categories].sort((a, b) => a.order - b.order);
  const sortedSeries = [...series].sort((a, b) => a.order - b.order);
  const getDataPointValue = (c, s) => dataPoints.find((d) => d.category_id === c && d.series_id === s)?.value || 0;

  const updateDataPoint = (categoryId, seriesId, value) => {
    const newDataPoints = [...dataPoints];
    const index = newDataPoints.findIndex((d) => d.category_id === categoryId && d.series_id === seriesId);
    if (index !== -1) {
      newDataPoints[index] = {
        ...newDataPoints[index],
        value: parseInt(value) || 0,
      };
      setAttributes({ dataPoints: newDataPoints });
    }
  };

  const updateSeries = (index, field, value) => {
    const newSeries = [...series];
    newSeries[index] = { ...newSeries[index], [field]: value };
    setAttributes({ series: newSeries });
  };

  const addNewSeries = () => {
    const newId = 'series-' + Date.now();
    const newOrder = series.length + 1;
    const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];
    const newColor = colors[series.length % colors.length];

    const newSeries = [
      ...series,
      {
        id: newId,
        name: 'New Series',
        color: newColor,
        order: newOrder,
      },
    ];

    // Add data points for all categories for the new series with default value of 0
    const newDataPoints = [...dataPoints];
    categories.forEach((cat) => {
      newDataPoints.push({
        category_id: cat.id,
        series_id: newId,
        // value: 0,
        value: 35,
      });
    });

    setAttributes({
      series: newSeries,
      dataPoints: newDataPoints,
    });
  };

  const removeSeries = (seriesId) => {
    // Remove the series
    const newSeries = series.filter((s) => s.id !== seriesId);

    // Remove all data points for this series
    const newDataPoints = dataPoints.filter((d) => d.series_id !== seriesId);

    setAttributes({
      series: newSeries,
      dataPoints: newDataPoints,
    });
  };

  const duplicateSeries = (seriesId) => {
    const index = series.findIndex((s) => s.id === seriesId);
    if (index === -1) return;

    const seriesToDuplicate = series[index];
    const newId = 'series-' + Date.now();

    // insert just after original series
    const newSeries = [
      ...series.slice(0, index + 1),
      {
        id: newId,
        name: seriesToDuplicate.name,
        color: seriesToDuplicate.color,
        order: seriesToDuplicate.order + 1,
      },
      ...series.slice(index + 1),
    ].map((ser, i) => ({
      ...ser,
      order: i + 1, // ✅ normalize order
    }));

    // Duplicate data points for this series
    const newDataPoints = [...dataPoints];
    categories.forEach((cat) => {
      const originalValue = getDataPointValue(cat.id, seriesId);
      newDataPoints.push({
        category_id: cat.id,
        series_id: newId,
        value: originalValue,
      });
    });

    setAttributes({
      series: newSeries,
      dataPoints: newDataPoints,
    });
  };

  //-----Upload funtion Start-------

  const isValidCssColor = (color) => {
    const s = new Option().style;
    s.color = color;
    return s.color !== '';
  };

  const makeSafeId = (text, prefix, usedMap) => {
    const base =
      String(text)
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '') || `${prefix}-item`;
    let candidate = `${prefix}-${base}`;
    let index = 2;
    while (usedMap[candidate]) {
      candidate = `${prefix}-${base}-${index}`;
      index++;
    }
    usedMap[candidate] = true;
    return candidate;
  };

  const convertRowsToChartData = (rows = []) => {
    const categoryIdMap = {};
    const seriesIdMap = {};
    const usedCategoryIds = {};
    const usedSeriesIds = {};
    const categoriesOut = [];
    const seriesOut = [];
    const dataPointsOut = [];

    rows.forEach((row) => {
      const categoryName = String(row.category ?? row.Category ?? '').trim();
      const seriesName = String(row.series ?? row.Series ?? '').trim();
      const value = Number(row.value ?? row.Value);
      const rowColor = String(row.color ?? row.Color ?? '').trim();

      if (!categoryName || !seriesName || Number.isNaN(value)) {
        return;
      }

      if (!categoryIdMap[categoryName]) {
        const categoryId = makeSafeId(categoryName, 'category', usedCategoryIds);
        categoryIdMap[categoryName] = categoryId;
        categoriesOut.push({
          id: categoryId,
          name: categoryName,
          order: categoriesOut.length + 1,
        });
      }

      if (!seriesIdMap[seriesName]) {
        const seriesId = makeSafeId(seriesName, 'series', usedSeriesIds);
        seriesIdMap[seriesName] = seriesId;
        seriesOut.push({
          id: seriesId,
          name: seriesName,
          color: rowColor && isValidCssColor(rowColor) ? rowColor : DEFAULT_SERIES_COLORS[seriesOut.length % DEFAULT_SERIES_COLORS.length],
          order: seriesOut.length + 1,
        });
      }

      dataPointsOut.push({
        category_id: categoryIdMap[categoryName],
        series_id: seriesIdMap[seriesName],
        value,
      });
    });

    return {
      categories: categoriesOut,
      series: seriesOut,
      dataPoints: dataPointsOut,
    };
  };

  const handleDataUpdate = (data) => {
    if (data && typeof data === 'object' && !Array.isArray(data) && Array.isArray(data.categories) && Array.isArray(data.series) && Array.isArray(data.dataPoints)) {
      setAttributes({
        categories: data.categories,
        series: data.series,
        dataPoints: data.dataPoints,
      });
      return;
    }

    if (Array.isArray(data)) {
      const converted = convertRowsToChartData(data);
      setAttributes(converted);
    }
  };

  const validateCommonCSV = (text) => {
    const lines = text
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    if (!lines.length) {
      return {
        data: { categories: [], series: [], dataPoints: [] },
        errors: [__('CSV is empty', 'chart-block')],
        skippedCount: 0,
        totalRows: 0,
        successCount: 0,
      };
    }

    const headers = smartSplit(lines[0]).map((h) => h.toLowerCase().trim());
    const categoryIndex = headers.indexOf('category');
    const seriesIndex = headers.indexOf('series');
    const valueIndex = headers.indexOf('value');
    const colorIndex = headers.indexOf('color');

    if (categoryIndex === -1 || seriesIndex === -1 || valueIndex === -1) {
      return {
        data: { categories: [], series: [], dataPoints: [] },
        errors: [__('Missing required columns. Use: category, series, value, color', 'chart-block')],
        skippedCount: 0,
        totalRows: lines.length - 1,
        successCount: 0,
      };
    }

    const errors = [];
    let skippedCount = 0;
    const parsedRows = [];

    lines.slice(1).forEach((line, idx) => {
      const rowNumber = idx + 2;
      const cols = smartSplit(line);
      const category = (cols[categoryIndex] || '').trim();
      const seriesName = (cols[seriesIndex] || '').trim();
      const rawValue = (cols[valueIndex] || '').trim();
      const color = (cols[colorIndex] || '').trim();
      const value = Number(rawValue);

      if (!category) {
        errors.push(sprintf(/* translators: %s: row number. */ __('Row %s: category is required', 'chart-block'), String(rowNumber)));
        skippedCount++;
        return;
      }
      if (!seriesName) {
        errors.push(sprintf(/* translators: %s: row number. */ __('Row %s: series is required', 'chart-block'), String(rowNumber)));
        skippedCount++;
        return;
      }
      if (rawValue === '' || Number.isNaN(value)) {
        errors.push(sprintf(/* translators: %s: row number. */ __('Row %s: value must be a number', 'chart-block'), String(rowNumber)));
        skippedCount++;
        return;
      }
      if (color && !isValidCssColor(color)) {
        errors.push(sprintf(/* translators: %s: row number. */ __('Row %s: color must be a valid CSS color', 'chart-block'), String(rowNumber)));
        skippedCount++;
        return;
      }

      parsedRows.push({
        category,
        series: seriesName,
        value,
        color,
      });
    });

    const converted = convertRowsToChartData(parsedRows);
    return {
      data: converted,
      errors,
      skippedCount,
      totalRows: lines.length - 1,
      successCount: parsedRows.length,
    };
  };

  const validateCommonJSON = (json) => {
    const errors = [];
    const isObjectRoot = json && typeof json === 'object' && !Array.isArray(json);
    const hasRowShape = Array.isArray(json);
    const hasStructuredShape = isObjectRoot && Array.isArray(json.categories) && Array.isArray(json.series) && Array.isArray(json.dataPoints);

    if (!hasStructuredShape && !hasRowShape) {
      if (isObjectRoot) {
        const missingOrInvalid = ['categories', 'series', 'dataPoints'].filter((key) => !Array.isArray(json[key]));
        errors.push(__('Invalid JSON object format.', 'chart-block'));
        errors.push(__('Use object format: { categories: [], series: [], dataPoints: [] }', 'chart-block'));
        if (missingOrInvalid.length) {
          errors.push(`Missing or invalid array key(s): ${missingOrInvalid.join(', ')}`);
        }
        errors.push(__('Or use row-array format: [{ "category":"January", "series":"Electronics", "value":30, "color":"#3b82f6" }]', 'chart-block'));
        return errors;
      }
      return [__('Invalid JSON root. Use an object or an array.', 'chart-block')];
    }

    if (hasStructuredShape) {
      if (json.categories.length === 0) {
        errors.push(__('categories array should not be empty.', 'chart-block'));
      }
      if (json.series.length === 0) {
        errors.push(__('series array should not be empty.', 'chart-block'));
      }

      json.categories.forEach((cat, index) => {
        if (!cat || typeof cat !== 'object') {
          errors.push(`categories[${index}] must be an object.`);
          return;
        }
        if (typeof cat.id !== 'string' || !cat.id.trim()) {
          errors.push(`categories[${index}].id must be text (string), number is not allowed.`);
        }
        if (!String(cat.name ?? '').trim()) {
          errors.push(`categories[${index}].name is required.`);
        }
      });

      json.series.forEach((ser, index) => {
        if (!ser || typeof ser !== 'object') {
          errors.push(`series[${index}] must be an object.`);
          return;
        }

        if (typeof ser.id !== 'string' || !String(ser.id ?? '').trim()) {
          errors.push(`series[${index}].id must be text (string), number is not allowed.`);
        }

        if (!String(ser.name ?? '').trim()) {
          errors.push(`series[${index}].name is required.`);
        }
        const color = String(ser.color ?? '').trim();
        if (color && !isValidCssColor(color)) {
          errors.push(`series[${index}].color must be a valid CSS color.`);
        }
      });

      json.dataPoints.forEach((point, index) => {
        if (!point || typeof point !== 'object') {
          errors.push(`dataPoints[${index}] must be an object.`);
          return;
        }
        if (!String(point.category_id ?? '').trim()) {
          errors.push(`dataPoints[${index}].category_id is required.`);
        }
        if (!String(point.series_id ?? '').trim()) {
          errors.push(`dataPoints[${index}].series_id is required.`);
        }
        if (Number.isNaN(Number(point.value))) {
          errors.push(`dataPoints[${index}].value must be a number.`);
        }
      });
    }

    if (hasRowShape) {
      if (json.length === 0) {
        errors.push(__('JSON row array is empty.', 'chart-block'));
      }

      json.forEach((row, index) => {
        const rowNumber = index + 1;
        if (!row || typeof row !== 'object') {
          errors.push(`Row ${rowNumber}: each item must be an object.`);
          return;
        }

        const category = String(row.category ?? '').trim();
        const seriesName = String(row.series ?? '').trim();
        const rawValue = row.value;
        const color = String(row.color ?? '').trim();

        if (!category) {
          errors.push(`Row ${rowNumber}: category is required.`);
        }
        if (!seriesName) {
          errors.push(`Row ${rowNumber}: series is required.`);
        }
        if (rawValue === '' || rawValue === undefined || Number.isNaN(Number(rawValue))) {
          errors.push(`Row ${rowNumber}: value must be a number.`);
        }
        if (color && !isValidCssColor(color)) {
          errors.push(`Row ${rowNumber}: color must be a valid CSS color.`);
        }
      });
    }

    return errors;
  };

  return (
    <>
      <PanelBody className="bPlPanelBody addRemoveDatasets" title={__('Add or Remove Datasets', 'chart-block')} initialOpen={false}>
        <div className="bpbcb-uploadAndDownloadButton">
          {/* Upload */}
          <FileUploadUtility
            onDataUpdate={handleDataUpdate}
            validateJSON={validateCommonJSON}
            validateCSV={(text) => validateCommonCSV(text)}
            errorExampleMessage={__('Missing data in file. Example columns: category, series, value, color. Example row: January, Electronics, 30, #3b82f6', 'chart-block')}
          />
          {/* Download button */}
          <DownloadButton categories={categories} series={series} dataPoints={dataPoints} themeStyle={themeStyle} options={options} />
          <Notice status="info">{__('You can edit the sample file and re upload above.', 'chart-block')}</Notice>
        </div>

        <Spacer marginTop={4} marginBottom={4} />
        {categories.map((cat, index) => (
          <>
            <PanelRow key={index} components-panel__row>
              <Label className="chart-bpl-label">{sprintf(/* translators: %s: label number. */ __('Label %s :', 'chart-block'), String(index + 1))}</Label>
              <TextControl value={cat.name} onChange={(value) => updateCategory(index, 'name', value)} __next40pxDefaultSize __nextHasNoMarginBottom />

              <Tooltip text={__('Remove this Dataset', 'chart-block')} placement="top" position="top">
                <Button className="removeDataset" onClick={() => removeCategory(cat.id)}>
                  <Dashicon icon="no" />
                </Button>
              </Tooltip>
              <Tooltip text={__('Duplicate this Dataset', 'chart-block')} placement="top" position="top">
                <Button icon={copyIcon} onClick={() => duplicateCategory(cat.id)} label={__('Duplicate Category', 'chart-block')} className="category-duplicate-button" />
              </Tooltip>
            </PanelRow>
          </>
        ))}

        <div className="addItem mt10 mb10 bcb-addItem">
          <Button label={__('Add New Dataset', 'chart-block')} onClick={addNewCategory}>
            <Dashicon icon="plus" />
            {__('Add New Dataset', 'chart-block')}
          </Button>
        </div>

        {sortedCategories.map((cat, index) => (
          <div key={cat.id} style={{ marginBottom: '20px' }}>
            <PanelBody className="bPlPanelBody editItem " title={`${cat.name} ${index + 1}:`} initialOpen={false}>
              {sortedSeries.map((ser) => {
                const value = getDataPointValue(cat.id, ser.id);
                return (
                  <NumberControl
                    key={`${cat.id}-${ser.id}`}
                    label={`${ser.name} :`}
                    value={value}
                    onChange={(val) => updateDataPoint(cat.id, ser.id, val)}
                    type="number"
                    __next40pxDefaultSize
                    __nextHasNoMarginBottom
                  />
                );
              })}
            </PanelBody>
          </div>
        ))}
      </PanelBody>

      <PanelBody className="bPlPanelBody editItem" title={themeStyle === 'themeThree' ? __('Series (Lines)', 'chart-block') : __('Series (Bars)', 'chart-block')} initialOpen={false}>
        {series?.map((ser, index) => (
          <div key={ser?.id} className="series-control-item">
            <TextControl label={__('Series Name :', 'chart-block')} value={ser.name} onChange={(value) => updateSeries(index, 'name', value)} __next40pxDefaultSize __nextHasNoMarginBottom />
            <ColorControl
              label={__('Color :', 'chart-block')}
              value={ser?.color}
              onChange={(vl) =>
                setAttributes({
                  series: updateData(series, vl, index, 'color'),
                })
              }
            />

            <PanelRow className="itemAction">
              <Button
                className="removeItem"
                label={__('Remove', 'chart-block')}
                onClick={(e) => {
                  e.preventDefault();
                  removeSeries(ser.id);
                }}
              >
                <Dashicon icon="no" />
                {__('Remove', 'chart-block')}
              </Button>

              <Button
                className="duplicateItem"
                label={__('Duplicate', 'chart-block')}
                onClick={(e) => {
                  e.preventDefault();
                  duplicateSeries(ser.id);
                }}
              >
                {copyIcon}
                {__('Duplicate', 'chart-block')}
              </Button>
            </PanelRow>
            <Spacer marginTop={4} marginBottom={4} />
          </div>
        ))}
        <div className="addItem mt10 mb10 bcb-addItem">
          <Button label={__('Add New Dataset', 'chart-block')} onClick={addNewSeries}>
            <Dashicon icon="plus" />
            {__('Add New Series', 'chart-block')}
          </Button>
        </div>
      </PanelBody>
    </>
  );
};

export default CommonData;
