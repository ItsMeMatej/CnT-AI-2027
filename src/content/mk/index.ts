/** Macedonian content (Cyrillic). Must have exactly the same shape as src/content/en. */
import type { Content } from '../../i18n';
import ui from './ui';
import home from './home';
import services from './services';
import useCases from './use-cases';
import faq from './faq';
import pages from './pages';
import legal from './legal';
import visuals from './visuals';
import { caseStudies } from './case-studies';
import { trackRecord } from './track-record';

const mk: Content = { ui, home, services, useCases, faq, pages, legal, visuals, caseStudies, trackRecord };
export default mk;
