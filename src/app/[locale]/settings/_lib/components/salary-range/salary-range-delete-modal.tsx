import React from 'react';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useTranslations} from 'next-intl';
import {Text} from '@mantine/core';
import {useSalaryRangeActions} from '@settings/_lib/hooks/offer-settings/salary-range/use-salary-range-actions';
import {ISalaryRangeDeleteParams} from '@settings/_lib/models/offer-settings/salary-range.interface';

export const SalaryRangeDeleteModal = ({
	isDeleteModalOpened,
	onCloseDeleteModal,
	selectedSalaryRange
}: ISalaryRangeDeleteParams): React.ReactElement => {
	const tLabels = useTranslations('core');
	const t = useTranslations('salary_range');
	const {onSubmit: handleDelete, isSubmittingSalaryRange: isLoadingDelete} = useSalaryRangeActions({
		closeModal: onCloseDeleteModal
	});

	return (
		<KbModal
			modalSchema={{
				title: tLabels('delete'),
				type: 'danger',
				closeLabel: tLabels('close')
			}}
			onSubmitClick={() => handleDelete({actionType: 'delete', formValue: {_id: selectedSalaryRange?._id}})}
			opened={isDeleteModalOpened}
			onCloseModal={onCloseDeleteModal}
			isModalFooterDisabled={isLoadingDelete}
		>
			<Text mt={'md'}>{t('delete_content')}</Text>
		</KbModal>
	);
};
