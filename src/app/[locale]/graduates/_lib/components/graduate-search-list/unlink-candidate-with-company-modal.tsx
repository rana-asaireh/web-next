import {Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useCandidateCompanyActions} from '@graduates/_lib/hooks/use-candidate-company-actions';

const UnlinkCandidateWithCompany = ({
	isModalOpen,
	handleModalClose
}: {
	isModalOpen: boolean;
	handleModalClose: () => void;
}): React.ReactNode => {
	const t = useTranslations('graduate_search');
	const {handleSubmit} = useCandidateCompanyActions({handleModalClose});

	return (
		<KbModal
			modalSchema={{
				size: 'md',
				closeIcon: true,
				title: t('unlink_candidate_with_company'),
				submitLabel: t('yes'),
				closeLabel: t('no')
			}}
			opened={isModalOpen}
			setOpened={handleModalClose}
			onCloseModal={handleModalClose}
			onSubmitClick={() => handleSubmit({type: 'unlink'})}
		>
			<Text>{t('are_you_sure_want_to_unlink')}</Text>
		</KbModal>
	);
};

export default UnlinkCandidateWithCompany;
