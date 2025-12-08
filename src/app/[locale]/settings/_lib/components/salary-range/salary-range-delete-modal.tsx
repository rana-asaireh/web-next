import React from 'react';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {KbModalFooter} from '@core-adapter/_lib/components/kb-modal/kb-modal-footer';
import {useTranslations} from 'next-intl';
import {Text} from '@mantine/core';
import {useSalaryRangeActions} from '@settings/_lib/hooks/salary-range/use-salary-range-actions';
import {ISalaryRangeDeleteParams} from '@settings/_lib/models/offer-settings/salary-range.interface';
import {KbBlockquoteMessage} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';

export const SalaryRangeDeleteModal = ({
	isDeleteModalOpened,
	onCloseDeleteModal,
	selectedSalaryRange
}: ISalaryRangeDeleteParams): React.ReactElement => {
	const tLabels = useTranslations('core');
	const t = useTranslations('salary_range');
	const {
		onSubmit: handleDelete,
		isSubmittingSalaryRange: isLoadingDelete,
		error
	} = useSalaryRangeActions({
		closeModal: onCloseDeleteModal
	});

	return (
		<KbModal
			modalSchema={{
				title: tLabels('delete'),
				size: 'md',
				titleSize: 'lg',
				type: 'danger',
				footer: (modalProps) => (
					<KbModalFooter
						{...modalProps}
						modalSchema={{
							type: 'danger'
						}}
					/>
				)
			}}
			onSubmitClick={() => handleDelete({actionType: 'delete', formValue: {_id: selectedSalaryRange?._id}})}
			opened={isDeleteModalOpened}
			setOpened={onCloseDeleteModal}
			onCloseModal={onCloseDeleteModal}
			isModalFooterDisabled={isLoadingDelete}
		>
			<Text>{t('delete_content')}</Text>
			{error?.message && (
				<KbBlockquoteMessage>
					<Text c={LAYOUT_COLORS.DANGER_COLOR}>{error?.message}</Text>
				</KbBlockquoteMessage>
			)}
		</KbModal>
	);
};
