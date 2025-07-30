import {FunctionComponent} from 'react';
import PublicJobsList from '@jobs/_lib/components/public-jobs-list/public-jobs-list';
import {LandingPageFixedHeader} from '@public-module/_lib/components/public-layout/landing-page-fixed-header';
import MobileAppDownloadButton from '@public-module/_lib/components/public-layout/mobile-app-download-button';
import KbCopyRight from '@core-adapter/_lib/components/kb-copyright/kb-copyright';

//SETUP:: Configure this according to your needs.
export const LANDING_PAGE_PREDEFINED_COMPONENTS: {
	[key: string]: FunctionComponent;
} = {
	KbCopyRight: KbCopyRight,
	AppLinkButton: MobileAppDownloadButton,
	Header: LandingPageFixedHeader,
	PublicJobsList: PublicJobsList
};
