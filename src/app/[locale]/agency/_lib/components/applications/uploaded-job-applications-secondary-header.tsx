import React from 'react';
import {UploadCvModal} from '@agency/_lib/components/shared-jobs/upload-cv-modal';
import {ImportBulkCv} from '@agency/_lib/components/shared-jobs/import-bulk-cv';
import {IconFileSpreadsheet} from '@tabler/icons-react';
import {KbButton} from '@bloovo/web-core/ui';
import {useTranslations} from 'next-intl';
import {useScreen} from '@bloovo/web-core/hooks';
import {useSharedJobsDetails} from '@agency/_lib/hooks/use-shared-jobs-details';
import {Flex} from '@mantine/core';

export const UploadedJobApplicationsSecondaryHeader = ({
	jobPostId,
	agencyId
}: {
	jobPostId: string;
	agencyId: string;
}): React.ReactElement => {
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
			<UploadCvModal jobPostId={jobPostId} agencyId={agencyId} />
			<ImportBulkCv jobPostId={jobPostId} agencyId={agencyId} />
		</Flex>
	);
};
