import { lazy } from 'react';

const AboutUsPage = lazy(() => import('./AboutUsPage'));
const AcademicsPage = lazy(() => import('./AcademicsPage'));
const AdmissionsPage = lazy(() => import('./AdmissionsPage'));
const ExaminationsPage = lazy(() => import('./ExaminationsPage'));
const PlacementsPage = lazy(() => import('./PlacementsPage'));
const ResearchPage = lazy(() => import('./ResearchPage'));
const FacilitiesPage = lazy(() => import('./FacilitiesPage'));
const AccreditationPage = lazy(() => import('./AccreditationPage'));
const CampusLifePage = lazy(() => import('./CampusLifePage'));
const CellsPage = lazy(() => import('./CellsPage'));
const ContactUsPage = lazy(() => import('./ContactUsPage'));
const LocationMapPage = lazy(() => import('./LocationMapPage'));
const CampusTourPage = lazy(() => import('./CampusTourPage'));
const ApplyNowPage = lazy(() => import('./ApplyNowPage'));
const NaacPage = lazy(() => import('./NaacPage'));
const NirfPage = lazy(() => import('./NirfPage'));
const FeeStructurePage = lazy(() => import('./FeeStructurePage'));
const ErpPage = lazy(() => import('./ErpPage'));
const DailyNewsPage = lazy(() => import('./DailyNewsPage'));
const GalleryPage = lazy(() => import('./GalleryPage'));
const SpotlightDetailPage = lazy(() => import('./SpotlightDetailPage'));

export const PAGE_COMPONENTS = {
  about: AboutUsPage,
  academics: AcademicsPage,
  admissions: AdmissionsPage,
  examinations: ExaminationsPage,
  placements: PlacementsPage,
  research: ResearchPage,
  facilities: FacilitiesPage,
  accreditation: AccreditationPage,
  'campus-life': CampusLifePage,
  cells: CellsPage,
  contact: ContactUsPage,
  'location-map': LocationMapPage,
  'campus-tour': CampusTourPage,
  apply: ApplyNowPage,
  naac: NaacPage,
  nirf: NirfPage,
  'fee-structure': FeeStructurePage,
  erp: ErpPage,
  'daily-news': DailyNewsPage,
  gallery: GalleryPage,
  spotlight: SpotlightDetailPage,
};
