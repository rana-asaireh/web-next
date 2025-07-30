'use client';

import React from 'react';
import {
	IconChevronsLeft,
	IconChevronsRight,
	IconSquareRoundedX
} from '@tabler/icons-react';
import {MoveToStageModalBody} from '@jobs/_lib/components/hiring-process/hiring-process-action-stage/move-to-stage-modal-body/move-to-stage-modal-body';
import {FormProvider, useForm} from 'react-hook-form';
import {useLocale, useTranslations} from 'next-intl';
import {STAGES_ORDER} from '@jobs/_lib/constants/constants';
import useMoveApplicantsToStage from '@jobs/_lib/components/card-actions/hooks/use-move-applicants-to-stage';
import {IMoveToApplicantsStage} from '@jobs/_lib/components/card-actions/models/move-applicants-to-stage.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {LANGUAGES} from '@bloovo/web-core/constants';
import {
	IKbCardActionButton,
	KbCardActionButton,
	KbModal
} from '@bloovo/web-core/ui';
import {showDangerToast} from '@bloovo/web-core/utils';
import KbProtectedButton from '@core-adapter/_lib/components/kb-protected-button/kb-protected-button';

const MoveToStage: React.FC<IMoveToApplicantsStage> = ({
	applicationId,
	currentStage,
	isUnsuccessful = false
}) => {
	const t = useTranslations('jobs');
	const locale = useLocale();
	const methods = useForm<{notifyCandidate: boolean}>({});
	const {
		openMoveApplicantsToStageModal,
		theStageToMoveInto,
		loading,
		error,
		setMoveApplicantsToStageModal,
		handleSubmitMoveApplicantsToStage
	} = useMoveApplicantsToStage({applicationId, currentStage});

	const currentStageOrder = currentStage?.stage?.order;
	const nameOfStage = isUnsuccessful
		? theStageToMoveInto?.unsuccessfulStage?.name
		: theStageToMoveInto?.nextStage?.name;

	const canPerformActionMoveToStage =
		currentStageOrder !== STAGES_ORDER.UNSUCCESSFUL &&
		currentStageOrder !== STAGES_ORDER.SUCCESSFUL;

	const handleOpenModal = (): void => {
		if (!canPerformActionMoveToStage) {
			const messageKey = isUnsuccessful
				? 'this_candidate_cant_be_moved_to_unsuccessful_stage'
				: 'this_candidate_cant_be_moved_to_the_next_stage';
			showDangerToast({
				title: t('no_available_actions'),
				message: t(messageKey)
			});

			return;
		}
		setMoveApplicantsToStageModal(true);
	};

	const tooltipTitle = isUnsuccessful
		? t('move_to_unsuccessful_stage')
		: t('move_to_next_stage');
	const colorCardActionButton = isUnsuccessful
		? LAYOUT_COLORS.DANGER_COLOR
		: LAYOUT_COLORS.HEADING;
	const IconChevronsDirection =
		locale === LANGUAGES?.en?.abbreviation
			? IconChevronsRight
			: IconChevronsLeft;
	const iconCardActionButton = isUnsuccessful
		? IconSquareRoundedX
		: IconChevronsDirection;
	const cardActionButtonProps: IKbCardActionButton = {
		tooltipTitle,
		color: colorCardActionButton,
		icon: iconCardActionButton,
		permissions: [
			isUnsuccessful
				? USER_PERMISSIONS.MOVE_CANDIDATE_TO_SUCCESSFUL_UNSUCCESSFUL_STAGES
				: USER_PERMISSIONS.MOVE_CANDIDATE_TO_NEXT_STAGE
		],
		allowedUserTypes: [USER_TYPE.EMPLOYER],
		onClick: handleOpenModal
	};
	const {permissions, allowedUserTypes} = cardActionButtonProps;

	const handleModalSubmit = methods.handleSubmit((data) =>
		handleSubmitMoveApplicantsToStage({
			notifyCandidate: !!data?.notifyCandidate,
			stageId: isUnsuccessful
				? theStageToMoveInto?.unsuccessfulStage?._id
				: theStageToMoveInto?.nextStage?._id
		})
	);

	return (
		<>
			<KbProtectedButton
				requiredPermissions={permissions}
				allowedUserTypes={allowedUserTypes}
			>
				<KbCardActionButton {...cardActionButtonProps} />
			</KbProtectedButton>
			<FormProvider {...methods}>
				<KbModal
					modalSchema={{
						size: 'sm',

						growSubmitButtons: true,
						submitLabel: t('yes'),
						closeLabel: t('no')
					}}
					isModalFooterDisabled={loading}
					opened={openMoveApplicantsToStageModal}
					setOpened={setMoveApplicantsToStageModal}
					onSubmitClick={handleModalSubmit}
					allowedUserTypes={[USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]}
				>
					<MoveToStageModalBody
						nextStage={nameOfStage}
						error={error}
					/>
				</KbModal>
			</FormProvider>
		</>
	);
};

export default MoveToStage;
