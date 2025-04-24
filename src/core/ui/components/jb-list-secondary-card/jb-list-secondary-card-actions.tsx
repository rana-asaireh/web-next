'use client';

import JbCardActionButton from '@/core/ui/components/jb-card-action-button/jb-card-action-button';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {Group, Text} from '@mantine/core';
import {
	IconPencilMinus,
	IconRotateClockwise,
	IconTrash
} from '@tabler/icons-react';
import JbModal from '@/core/ui/components/jb-modal/jb-modal';
import useJbListSecondaryCardActions from './hooks/use-jb-list-secondary-card-actions';
import {IJbListSecondaryCardActions} from './models/jb-list-secondary-card-interface';
import {USER_TYPE} from '@/core/constants/general';

const JbListSecondaryCardActions = ({
	requiredPermissions,
	item,
	t,
	onClickDeleteButton,
	onClickEditButton
}: IJbListSecondaryCardActions): React.ReactNode => {
	const {
		modalDetail,
		loading,
		isModalOpen,
		handleModalClose,
		handleRestore,
		handleDelete,
		handleModalDeleteSubmit
	} = useJbListSecondaryCardActions({
		item,
		t,
		onClickDeleteButton
	});

	const allowedUserTypes = [USER_TYPE.EMPLOYER, USER_TYPE.ADMIN];

	return (
		<>
			<Group gap="sm" wrap="nowrap" justify="end">
				{item?.deleted && !item?.fixed ? (
					<JbCardActionButton
						color={LAYOUT_COLORS.HEADING}
						icon={IconRotateClockwise}
						permissions={requiredPermissions?.deleteRestore}
						allowedUserTypes={allowedUserTypes}
						onClick={handleRestore}
					/>
				) : (
					<>
						<JbCardActionButton
							color={LAYOUT_COLORS.HEADING}
							icon={IconPencilMinus}
							permissions={requiredPermissions?.edit}
							allowedUserTypes={allowedUserTypes}
							onClick={() => onClickEditButton({item})}
						/>
						{!item?.fixed && (
							<JbCardActionButton
								color={LAYOUT_COLORS.DANGER_COLOR}
								icon={IconTrash}
								permissions={requiredPermissions?.deleteRestore}
								allowedUserTypes={allowedUserTypes}
								onClick={handleDelete}
							/>
						)}
					</>
				)}
			</Group>
			<JbModal
				modalSchema={{
					size: 'sm',
					growSubmitButtons: true,
					submitLabel: t('submit'),
					title: modalDetail.title,
					closeLabel: t('cancel'),
					type: modalDetail.type
				}}
				isModalFooterDisabled={loading}
				opened={isModalOpen}
				setOpened={handleModalClose}
				onSubmitClick={handleModalDeleteSubmit}
			>
				<Text>{modalDetail.content}</Text>
			</JbModal>
		</>
	);
};

export default JbListSecondaryCardActions;
