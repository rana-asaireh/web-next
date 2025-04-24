import {FunctionComponent} from 'react';
import PublicJobsList from '@jobs/_lib/components/public-jobs-list/public-jobs-list';
import {LandingPageFixedHeader} from '@public-module/_lib/components/public-layout/landing-page-fixed-header';
import MobileAppDownloadButton from '@public-module/_lib/components/public-layout/mobile-app-download-button';
import JbCopyRight from '@/core/ui/components/jb-copyright/jb-copyright';

export const LANDING_PAGE_PREDEFINED_COMPONENTS: {
	[key: string]: FunctionComponent;
} = {
	JbCopyRight: JbCopyRight,
	AppLinkButton: MobileAppDownloadButton,
	Header: LandingPageFixedHeader,
	PublicJobsList: PublicJobsList
};
