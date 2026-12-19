import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Demos from '../../../../bpl-tools/Admin/Demos';
import Pricing from '../../../../bpl-tools/Admin/Pricing';
import FeatureCompare from '../../../../bpl-tools/Admin/FeatureCompare';

import Layout from './Layout';
import Welcome from './Welcome';
import { demoInfo, pricingInfo } from '../utils/data';
import Settings from './Settings';
import GoogleFontsSetting from './GoogleFontsSetting';

const App = (props) => {
	const { isPremium } = props;

	return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout {...props} />}>
          <Route index element={<Welcome {...props} />} />

          <Route path="welcome" element={<Welcome {...props} />} />

          <Route path="demos" element={<Demos demoInfo={demoInfo} {...props} />} />

          {!isPremium && <Route path="pricing" element={<Pricing pricingInfo={pricingInfo} options={{}} {...props} />} />}

          {!isPremium && <Route path="feature-comparison" element={<FeatureCompare plans={['free', 'pro']} {...props} />} />}

          <Route path="settings" element={<><Settings {...props} /><GoogleFontsSetting {...props} /></>} />

          <Route path="*" element={<Navigate to="/welcome" replace />} />
        </Route>
      </Routes>
    </Router>
  );
}
export default App;