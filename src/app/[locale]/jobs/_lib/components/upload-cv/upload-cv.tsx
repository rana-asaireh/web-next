'use client';

import React, {ReactNode} from 'react';
import {useTranslations} from 'next-intl';
import {IconFileUpload} from '@tabler/icons-react';
import UploadCvFormWrapper from '@jobs/_lib/components/upload-cv/upload-cv-form-wrapper';
import {useDisclosure} from '@mantine/hooks';
import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import KbProtectedButton from '@core-adapter/_lib/components/kb-protected-button/kb-protected-button';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {KbButton} from '@bloovo/web-core/ui';
import {Box} from '@mantine/core';

const UploadCV = ({jobId}: {jobId: string}): ReactNode => {
	const t = useTranslations('upload_cv');
	const [opened, {open: openCertificateModal, close: closeCertificateModal}] =
		useDisclosure();

	return (
		<Box>
			<KbProtectedButton
				requiredPermissions={[USER_PERMISSIONS.UPLOAD_CV]}
				allowedUserTypes={[USER_TYPE.EMPLOYER]}
			>
				<KbButton
					schema={{
						label: t('upload_cv'),
						leftSection: <IconFileUpload size={20} />,
						variant: 'linkOutline',
						fullWidth: true
					}}
					onClick={openCertificateModal}
				></KbButton>
			</KbProtectedButton>

			{opened && (
				<UploadCvFormWrapper
					jobId={jobId}
					t={t}
					opened={opened}
					closeCertificateModal={closeCertificateModal}
				/>
			)}
		</Box>
	);
};

export default UploadCV;
