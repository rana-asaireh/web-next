import {Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useCandidateCompanyActions} from '@graduates/_lib/hooks/use-candidate-company-actions';
import {KbCardActionButton} from '@bloovo/web-core/ui';
import {IconLinkMinus} from '@tabler/icons-react';
import React from 'react';
import {useDisclosure} from '@mantine/hooks';

const UnlinkCandidateWithCompany = ({candidateId = ''}: {candidateId?: string}): React.ReactNode => {
	const t = useTranslations('graduates_search');
	const [isOpenedUnlinkCandidateModal, {open: handleModalCloseOpen, close: handleModalClose}] = useDisclosure(false);
	const {handleSubmit, isLoading} = useCandidateCompanyActions({handleModalClose, candidateId});

	return (
		<>
			<KbCardActionButton
				color="primary"
				icon={IconLinkMinus}
				onClick={handleModalCloseOpen}
				tooltipTitle={t('unlink_candidate_with_company')}
			/>
			<KbModal
				modalSchema={{
					size: 'md',
					closeIcon: true,
					title: t('unlink_candidate_with_company'),
					submitLabel: t('yes'),
					closeLabel: t('no')
				}}
				isModalFooterDisabled={isLoading}
				opened={isOpenedUnlinkCandidateModal}
				setOpened={handleModalClose}
				onCloseModal={handleModalClose}
				onSubmitClick={() => handleSubmit({type: 'unlink'})}
			>
				<Text>{t('are_you_sure_want_to_unlink')}</Text>
			</KbModal>
		</>
	);
};

export default UnlinkCandidateWithCompany;
