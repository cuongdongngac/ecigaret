import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import './custom.css'
import ExecutiveSnapshot from './components/ExecutiveSnapshot.vue'
import BudgetSummaryDashboard from './components/BudgetSummaryDashboard.vue'
import BudgetExplorer from './components/BudgetExplorer.vue'
import DisbursementPlan from './components/DisbursementPlan.vue'
import JobDescriptions from './components/JobDescriptions.vue'
import TaskMatrix from './components/TaskMatrix.vue'
import MilestoneStepper from './components/MilestoneStepper.vue'
import PersonnelOverview from './components/PersonnelOverview.vue'
import AcronymGlossary from './components/AcronymGlossary.vue'
import AcronymTooltips from './components/AcronymTooltips.vue'
import TechSystemOverview from './components/TechSystemOverview.vue'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'layout-bottom': () => h(AcronymTooltips)
    })
  },
  enhanceApp({ app }) {
    app.component('ExecutiveSnapshot', ExecutiveSnapshot)
    app.component('BudgetSummaryDashboard', BudgetSummaryDashboard)
    app.component('BudgetExplorer', BudgetExplorer)
    app.component('DisbursementPlan', DisbursementPlan)
    app.component('JobDescriptions', JobDescriptions)
    app.component('TaskMatrix', TaskMatrix)
    app.component('MilestoneStepper', MilestoneStepper)
    app.component('PersonnelOverview', PersonnelOverview)
    app.component('AcronymGlossary', AcronymGlossary)
    app.component('TechSystemOverview', TechSystemOverview)
  }
}
