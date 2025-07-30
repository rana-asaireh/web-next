import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {
	getStreamableFileUrl,
	showWarningToast,
	previewFile
} from '@bloovo/web-core/utils';

const useCvPreview = ({
	cv
}: {
	cv?: string;
}): {
	loading: boolean;
	handlePreview: () => void;
} => {
	const t = useTranslations('jobs');

	const [loading, setLoading] = useState(false);

	const fetchCvUrl = (): string => {
		return getStreamableFileUrl({
			id: cv
		});
	};

	const handlePreview = async () => {
		if (!cv) {
			return showWarningToast({
				title: t('no_cv_found'),
				message: t('no_cv_found_description'),
				t
			});
		}
		setLoading(true);
		const fileUrl = fetchCvUrl();
		if (fileUrl) {
			await previewFile({fileUrl});
			setLoading(false);
		}
	};

	return {
		loading,
		handlePreview
	};
};

export default useCvPreview;
