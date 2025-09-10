import { createBridgeComponent } from '@module-federation/bridge-react';

import AppWithProviders from './components/App';

export default createBridgeComponent({
  rootComponent: AppWithProviders
});