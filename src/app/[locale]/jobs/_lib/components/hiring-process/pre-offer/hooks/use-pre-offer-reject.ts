import {Dispatch, SetStateAction, useState} from 'react';
import {IJbModalSchema} from '@core/ui/components/jb-modal/models/jb-modal.interface';
import {useTranslations} from 'next-intl';

const usePreOfferReject = (): {
	openRejectModal: boolean;
	modalSchema: IJbModalSchema;
	setOpenRejectModal: Dispatch<SetStateAction<boolean>>;
} => {
	const t = useTranslations('jobs');

	const [openRejectModal, setOpenRejectModal] = useState(false);
	const modalSchema: IJbModalSchema = {
		submitLabel: t('reject'),
		size: 'md',
		growSubmitButtons: true
	};

	return {
		openRejectModal,
		modalSchema,
		setOpenRejectModal
	};
};

export default usePreOfferReject;
