import {USER_TYPE} from '@users/_lib/models/user.enum';
import {KbModal} from '@bloovo/web-core/ui';
import {Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {useUnlinkCandidateWithCompany} from '@graduates/_lib/hooks/use-unlink-candidate-with-company';

const UnlinkCandidateWithCompany = ({
	isModalOpen,
	handleModalClose
}: {
	isModalOpen: boolean;
	handleModalClose: () => void;
}): React.ReactNode => {
	const t = useTranslations('graduate_search');
	const {handleSubmit} = useUnlinkCandidateWithCompany({handleModalClose});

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
			onSubmitClick={handleSubmit}
			allowedUserTypes={[USER_TYPE.ADMIN]}
		>
			<Text>{t('are_you_sure_want_to_unlink')}</Text>
		</KbModal>
	);
};

export default UnlinkCandidateWithCompany;
