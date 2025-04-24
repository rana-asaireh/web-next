'use client';

import React, {ReactNode} from 'react';
import JbButton from '@core/ui/components/jb-button/jb-button';
import {useTranslations} from 'next-intl';
import {IconFileUpload} from '@tabler/icons-react';
import UploadCvFormWrapper from '@jobs/_lib/components/upload-cv/upload-cv-form-wrapper';
import {useDisclosure} from '@mantine/hooks';
import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import {USER_TYPE} from '@/core/constants/general';

const UploadCV = ({jobId}: {jobId: string}): ReactNode => {
	const t = useTranslations('upload_cv');
	const [opened, {open: openCertificateModal, close: closeCertificateModal}] =
		useDisclosure();

	return (
		<>
			<JbButton
				schema={{
					label: t('upload_cv'),
					leftSection: <IconFileUpload size={20} />,
					variant: 'linkOutline',
					fullWidth: true,
					requiredPermissions: [USER_PERMISSIONS.UPLOAD_CV],
					allowedUserTypes: [USER_TYPE.EMPLOYER]
				}}
				onClick={openCertificateModal}
			></JbButton>

			{opened && (
				<UploadCvFormWrapper
					jobId={jobId}
					t={t}
					opened={opened}
					closeCertificateModal={closeCertificateModal}
				/>
			)}
		</>
	);
};

export default UploadCV;
