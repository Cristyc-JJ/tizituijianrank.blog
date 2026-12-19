import type { Theme } from 'vitepress';
import DefaultTheme from 'vitepress/theme';
import Layout from './Layout.vue';
import HomeHero from './components/HomeHero.vue';
import EdgeNodePromotion from './components/EdgeNodePromotion.vue';
import RankingList from './components/RankingList.vue';
import ContextualRanking from './components/ContextualRanking.vue';
import BrandCard from './components/BrandCard.vue';
import BrandProfile from './components/BrandProfile.vue';
import CompareTable from './components/CompareTable.vue';
import CostCalculator from './components/CostCalculator.vue';
import BrandTimeline from './components/BrandTimeline.vue';
import TroubleshootingFlow from './components/TroubleshootingFlow.vue';
import FAQList from './components/FAQList.vue';
import SearchDialog from './components/SearchDialog.vue';
import RelatedArticles from './components/RelatedArticles.vue';
import AnswerFirst from './components/AnswerFirst.vue';
import KnowledgeCard from './components/KnowledgeCard.vue';
import StepGuide from './components/StepGuide.vue';
import WarningPanel from './components/WarningPanel.vue';
import CaseStudy from './components/CaseStudy.vue';
import RouteExplainer from './components/RouteExplainer.vue';
import PricingAnalysis from './components/PricingAnalysis.vue';

import './styles/variables.css';
import './styles/base.css';
import './styles/glass.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/article.css';
import './styles/animation.css';
import './styles/responsive.css';

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('HomeHero', HomeHero);
    app.component('EdgeNodePromotion', EdgeNodePromotion);
    app.component('RankingList', RankingList);
    app.component('ContextualRanking', ContextualRanking);
    app.component('RankingPanel', ContextualRanking);
    app.component('BrandCard', BrandCard);
    app.component('BrandProfile', BrandProfile);
    app.component('CompareTable', CompareTable);
    app.component('ComparisonTable', CompareTable);
    app.component('CostCalculator', CostCalculator);
    app.component('BrandTimeline', BrandTimeline);
    app.component('ArticleTimeline', BrandTimeline);
    app.component('TroubleshootingFlow', TroubleshootingFlow);
    app.component('FAQList', FAQList);
    app.component('FAQSection', FAQList);
    app.component('SearchDialog', SearchDialog);
    app.component('RelatedArticles', RelatedArticles);
    app.component('RelatedKnowledge', RelatedArticles);
    app.component('AnswerFirst', AnswerFirst);
    app.component('KnowledgeCard', KnowledgeCard);
    app.component('StepGuide', StepGuide);
    app.component('WarningPanel', WarningPanel);
    app.component('CaseStudy', CaseStudy);
    app.component('RouteExplainer', RouteExplainer);
    app.component('PricingAnalysis', PricingAnalysis);
  }
} satisfies Theme;
