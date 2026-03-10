import workspaceNavigationConfig from './workspace.navigation.config'
import crmNavigationConfig from './crm.navigation.config'
import governanceNavigationConfig from './governance.navigation.config'
import type { NavigationTree } from '@/@types/navigation'

// Active modules (Stage 1) only — frozen modules removed
const navigationConfig: NavigationTree[] = [
    ...workspaceNavigationConfig,
    ...crmNavigationConfig,
    ...governanceNavigationConfig,
]

export default navigationConfig
