import { sudanElectricityGuides } from "./electricity-sudan-2027-01-01";
import { mauritaniaElectricityGuides } from "./electricity-mauritania-2027-01-01";
import { libyaElectricityGuides } from "./electricity-libya-2027-01-01";
import { tunisiaElectricityGuides } from "./electricity-tunisia-2027-01-01";
import { algeriaElectricityGuides } from "./electricity-algeria-2026-12-31";
import { moroccoElectricityGuides } from "./electricity-morocco-2026-12-31";
import { iraqElectricityGuides } from "./electricity-iraq-2026-12-30";
import { lebanonElectricityGuides } from "./electricity-lebanon-2026-12-28";
import { jordanElectricityGuides } from "./electricity-jordan-2026-12-27";
import { bahrainElectricityGuides } from "./electricity-bahrain-2026-12-27";
import { omanElectricityGuides } from "./electricity-oman-2026-12-27";
import { kuwaitElectricityGuides } from "./electricity-kuwait-2026-12-26";
import { qatarElectricityGuides } from "./electricity-qatar-2026-12-26";
import { uaeElectricityGuides } from "./electricity-uae-2026-12-20";
import { saudiElectricityGuides } from "./electricity-saudi-2026-12-06";
import { consumerProtectionGuidesOct21 } from "./consumer-protection-2026-10-21";
import { taxRegistrationGuidesOct22 } from "./tax-registration-2026-10-22";
import { consularGuides } from "./consular-guides-2026-10-07";
import { consularGuidesOct8 } from "./consular-guides-2026-10-08";
import { electricityCompanyGuidesOct9 } from "./electricity-companies-2026-10-09";
import { electricityProcedureGuidesOct10 } from "./electricity-procedures-2026-10-10";
import { electricityConsumerGuidesOct11 } from "./electricity-consumer-2026-10-11";
import { telecomGuidesOct12 } from "./telecom-services-2026-10-12";
import { telecomGuidesOct13 } from "./telecom-services-2026-10-13";
import { telecomGuidesOct14 } from "./telecom-services-2026-10-14";
import { drivingLicenseGuidesOct15 } from "./driving-license-2026-10-15";
import { civilStatusGuidesOct16 } from "./civil-status-2026-10-16";
import { civilStatusGuidesOct17 } from "./civil-status-2026-10-17";
import { civilStatusGuidesOct18 } from "./civil-status-2026-10-18";
import { workPermitMilitaryGuidesOct19 } from "./work-permits-military-2026-10-19";
import { passportGuidesOct20 } from "./passport-guides-2026-10-20";
import { googleEditorGuides } from "./google-editor-guides-2026-10-03";
import { googleFormsSlidesGuides } from "./google-forms-slides-guides-2026-10-04";
import { egyptServiceGuides } from "./egypt-services-2026-10-06";
import { electricityKeywordGuides } from "./electricity-keywords-2026-10-06";
import { kingsoftExcelRecovery } from "./wps-excel-recovery-2026-11-04";
import type { ArticleContentOverride } from "./types";
import { digitalGuides } from "./digital-guides-2026-09-24";
import { dailyGuides } from "./digital-guides-2026-09-25";
import { housingGuides } from "./housing-guides-2026-09-26";
import { rationGuides } from "./ration-guides-2026-09-27";
import { civilGuides } from "./civil-guides-2026-09-28";
import { trafficGuides } from "./traffic-guides-2026-09-29";
import { windowsGuides } from "./windows-guides-2026-10-02";
import { chromeGuides } from "./chrome-guides-2026-10-01";
import { androidGuidesA } from "./android-guides-2026-09-30-a";
import { androidGuidesB } from "./android-guides-2026-09-30-b";
import { editorialRefreshNov22 } from "./editorial-refresh-2026-11-22";

// Add substantive articles here. Indexability is automatic, independent of editorial status; retain real source review dates.
const overrides: ArticleContentOverride[] = [...sudanElectricityGuides, ...mauritaniaElectricityGuides, ...libyaElectricityGuides, ...tunisiaElectricityGuides, ...algeriaElectricityGuides, ...moroccoElectricityGuides, ...iraqElectricityGuides, ...lebanonElectricityGuides, ...jordanElectricityGuides, ...bahrainElectricityGuides, ...omanElectricityGuides, ...kuwaitElectricityGuides, ...qatarElectricityGuides, ...uaeElectricityGuides, ...saudiElectricityGuides, ...kingsoftExcelRecovery, ...taxRegistrationGuidesOct22, ...consumerProtectionGuidesOct21, ...passportGuidesOct20, ...workPermitMilitaryGuidesOct19, ...civilStatusGuidesOct18, ...civilStatusGuidesOct17, ...civilStatusGuidesOct16, ...drivingLicenseGuidesOct15, ...telecomGuidesOct14, ...telecomGuidesOct13, ...telecomGuidesOct12, ...electricityConsumerGuidesOct11, ...electricityProcedureGuidesOct10, ...electricityCompanyGuidesOct9, ...consularGuidesOct8, ...consularGuides, ...electricityKeywordGuides, ...digitalGuides, ...dailyGuides, ...housingGuides, ...rationGuides, ...civilGuides, ...trafficGuides, ...androidGuidesA, ...androidGuidesB, ...chromeGuides, ...windowsGuides, ...googleEditorGuides, ...googleFormsSlidesGuides, ...egyptServiceGuides];

export const publishedContent: Map<number, ArticleContentOverride> = new Map(
  overrides.map((override) => [override.id, override]),
);
for (const refresh of editorialRefreshNov22) {
  const previous = publishedContent.get(refresh.id);
  if (!previous) throw new Error(`Editorial refresh requires an existing article: ${refresh.id}`);
  publishedContent.set(refresh.id, { ...previous, ...refresh });
}
