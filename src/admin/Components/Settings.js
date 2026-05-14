import { useState, useEffect } from 'react';
import { __ } from '@wordpress/i18n';

import useWPAjax from '../../../../bpl-tools/hooks/useWPAjax';

const Settings = ({ deleteDataOnUninstall, uninstallNonce }) => {
  const [enabled, setEnabled] = useState(deleteDataOnUninstall);
  const [notice, setNotice] = useState('');

  const { data, saveData, isLoading, error } = useWPAjax('chart_block_save_uninstall_option', { nonce: uninstallNonce }, false);

  useEffect(() => {
    if (data) {
      setEnabled(data.enabled);
      setNotice(data.message);
    }
  }, [data]);

  useEffect(() => {
    if (error) {
      setNotice(__('Failed to save setting.', 'chart-block'));
    }
  }, [error]);

  const handleToggle = () => {
    const newValue = !enabled;

    // Show confirm dialog when enabling (destructive action)
    if (newValue) {
      const confirmed = window.confirm(
        __('Are you sure? This will permanently delete all bChart shortcode posts and post view tracking data when the plugin is uninstalled.', 'chart-block')
      );

      if (!confirmed) return;
    }

    setNotice('');
    saveData({ enabled: String(newValue) });
  };

  return (
    <div className="bPlBcDashboardSettings bPlDashboardCard">
      <h2>{__('Delete Data on Uninstall', 'chart-block')}</h2>

      <p>{__('When enabled, all plugin data will be permanently deleted when you uninstall (delete) the plugin. This includes:', 'chart-block')}</p>

      <ul>
        <li>{__('All shortcode posts (chart_block post type)', 'chart-block')}</li>
        <li>{__('Post view tracking data', 'chart-block')}</li>
      </ul>

      <p className="settingsWarning">{__('⚠️ This action cannot be undone. Your data will be safe if you only deactivate the plugin.', 'chart-block')}</p>

      <div className="settingsControl">
        <label className="toggleControl">
          <input type="checkbox" checked={enabled} onChange={handleToggle} disabled={isLoading} />

          <span className="toggleSlider" />
        </label>

        <span className="toggleLabel">{enabled ? __('Data will be deleted on uninstall', 'chart-block') : __('Data will be preserved on uninstall', 'chart-block')}</span>
      </div>

      {notice && <div className={`settingsNotice ${enabled ? 'warning' : 'success'}`}>{notice}</div>}
    </div>
  );
};
export default Settings;
