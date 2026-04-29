import {Dispatch, SetStateAction, useState} from 'react';
import {useTranslations} from 'next-intl';
import {IKbModalSchema} from '@bloovo/web-core/ui';

const usePreOfferReject = (): {
	openRejectModal: boolean;
	modalSchema: IKbModalSchema;
	setOpenRejectModal: Dispatch<SetStateAction<boolean>>;
} => {
	const t = useTranslations('jobs');

	const [openRejectModal, setOpenRejectModal] = useState(false);
	const modalSchema: IKbModalSchema = {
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
