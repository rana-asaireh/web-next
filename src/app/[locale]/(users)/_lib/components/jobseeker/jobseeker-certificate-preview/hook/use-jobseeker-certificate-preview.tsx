import {useState} from 'react';
import {getStreamableFileUrl, previewFile} from '@/core/utils/files';
import {showWarningToast} from '@/core/utils/notifications';
import {ITranslateFunction} from '@/core/models/translation.interface';

const useJobseekerCertificatePreview = ({
	certificateId,
	t
}: {
	certificateId?: string;
	t: ITranslateFunction;
}): {
	loadingCertificate: boolean;
	openCertificateFile: () => void;
} => {
	const [loadingCertificate, setLoadingCertificate] = useState(false);

	const fetchCertificateUrl = (): string => {
		return getStreamableFileUrl({
			id: certificateId
		});
	};

	const openCertificateFile = async () => {
		if (certificateId) {
			setLoadingCertificate(true);
			const fileUrl = fetchCertificateUrl();
			if (fileUrl) {
				await previewFile({fileUrl});
			}
			setLoadingCertificate(false);
		} else {
			showWarningToast({
				title: t('no_certificate_file_found'),
				message: t('no_certificate_file_found_description'),
				t
			});
		}
	};

	return {
		loadingCertificate,
		openCertificateFile
	};
};

export default useJobseekerCertificatePreview;
