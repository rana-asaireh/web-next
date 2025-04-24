import JbButton from '@/core/ui/components/jb-button/jb-button';
import {IconEye} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import useJobseekerCertificatePreview from '@users/_lib/components/jobseeker/jobseeker-certificate-preview/hook/use-jobseeker-certificate-preview';
import {IconSizeValues} from '@core/ui/theme/constants';

const JobseekerCertificatePreview = ({
	certificateId
}: {
	certificateId?: string;
}): React.ReactNode => {
	const t = useTranslations('job_seeker');
	const {loadingCertificate, openCertificateFile} =
		useJobseekerCertificatePreview({
			certificateId,
			t
		});

	return (
		<JbButton
			schema={{
				variant: 'linkOutline',
				leftSection: <IconEye size={IconSizeValues.lg} />,
				label: t('view_certificate'),
				fullWidth: false,
				loading: loadingCertificate
			}}
			onClick={openCertificateFile}
		/>
	);
};

export default JobseekerCertificatePreview;
