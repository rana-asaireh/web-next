import React from 'react';
import {ImportBulkCv} from '@agency/_lib/components/shared-jobs/import-bulk-cv';
import {IconFileSpreadsheet} from '@tabler/icons-react';
import {KbButton} from '@bloovo/web-core/ui';
import {useTranslations} from 'next-intl';
import {useScreen} from '@bloovo/web-core/hooks';
import {useSharedJobsDetails} from '@agency/_lib/hooks/use-shared-jobs-details';
import {Flex} from '@mantine/core';
import {UploadCvModal} from '@users/_lib/components/upload-cv/upload-cv-modal';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {useDisclosure} from '@mantine/hooks';

export const UploadedJobApplicationsSecondaryHeader = ({
	jobPostId,
	agencyId
}: {
	jobPostId: string;
	agencyId: string;
}): React.ReactElement => {
	const [isUploadCvModalOpened, {open: openUploadCvModal, close: closeUploadCvModal}] = useDisclosure(false);
	const {settings: websiteSettings} = useWebsiteSettings();
	const isAgencyCandidateProtectedWorkFlow = websiteSettings?.apply_new_agency_work_flow ?? false;
	const t = useTranslations('agency');
	const {isMediumScreen} = useScreen();
	const {downloadBulkCvTemplate, isDownloadingSharedJobsTemplate} = useSharedJobsDetails({agencyId});

	return (
		<Flex direction={{base: 'column', md: 'row'}} gap="md" align="center" w={'100%'}>
			<KbButton
				schema={{
					size: 'lg',
					label: t('download_cv_template'),
					rightSection: <IconFileSpreadsheet size={20} stroke={2} />,
					variant: 'light',
					fullWidth: !!isMediumScreen,
					loading: isDownloadingSharedJobsTemplate
				}}
				onClick={downloadBulkCvTemplate}
			/>
			<UploadCvModal
				jobPostId={jobPostId}
				agencyId={agencyId}
				closeUploadCvModal={closeUploadCvModal}
				isUploadCvModalOpened={isUploadCvModalOpened}
				openUploadCvModal={openUploadCvModal}
				shouldShowCertificateSection={isAgencyCandidateProtectedWorkFlow}
			/>
			<ImportBulkCv jobPostId={jobPostId} agencyId={agencyId} />
		</Flex>
	);
};
