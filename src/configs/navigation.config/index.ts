import dashboardsNavigationConfig from './dashboards.navigation.config'
import workspaceNavigationConfig from './workspace.navigation.config'
import crmNavigationConfig from './crm.navigation.config'
import talentNavigationConfig from './talent.navigation.config'
import marketingNavigationConfig from './marketing.navigation.config'
import governanceNavigationConfig from './governance.navigation.config'
import uiComponentNavigationConfig from './ui-components.navigation.config'
import conceptsNavigationConfig from './concepts.navigation.config'
import authNavigationConfig from './auth.navigation.config'
import othersNavigationConfig from './others.navigation.config'
import guideNavigationConfig from './guide.navigation.config'
import type { NavigationTree } from '@/@types/navigation'

const navigationConfig: NavigationTree[] = [
    ...workspaceNavigationConfig,
    ...crmNavigationConfig,
    ...talentNavigationConfig,
    ...marketingNavigationConfig,
    ...governanceNavigationConfig,
    ...dashboardsNavigationConfig,
    ...conceptsNavigationConfig,
    ...uiComponentNavigationConfig,
    ...authNavigationConfig,
    ...othersNavigationConfig,
    ...guideNavigationConfig,
]

export default navigationConfig
