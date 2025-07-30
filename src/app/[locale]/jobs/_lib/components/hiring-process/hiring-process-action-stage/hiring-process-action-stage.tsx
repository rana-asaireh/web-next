import {SCREEN_LG_SIZE} from '@bloovo/web-core/theme';
import {Box, Flex} from '@mantine/core';
import {useViewportSize} from '@mantine/hooks';
import {useTranslations} from 'next-intl';
import React, {useState} from 'react';
import {FormProvider, useForm} from 'react-hook-form';
import useMoveToStage from '@jobs/_lib/components/hiring-process/hiring-process-action-stage/hooks/use-move-to-stage';
import {MoveToStageModalBody} from '@jobs/_lib/components/hiring-process/hiring-process-action-stage/move-to-stage-modal-body/move-to-stage-modal-body';
import {useInternalStages} from '@jobs/_lib/components/hiring-process/hooks/use-internal-stages';
import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import KbProtectedButton from '@core-adapter/_lib/components/kb-protected-button/kb-protected-button';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {KbButton, KbModal} from '@bloovo/web-core/ui';

const HiringProcessActionStage = ({
	children,
	disabled = false
}: {
	children?: React.ReactNode;
	disabled?: boolean;
}): React.ReactNode => {
	const t = useTranslations('hiring_process');
	const {width} = useViewportSize();
	const isFullWidth = width < SCREEN_LG_SIZE;
	const {
		openMoveToStageModal,
		loading,
		error,
		setOpenMoveToStageModal,
		handleSubmitMoveToStage,
		getUnsuccessfulStage,
		nextStageName
	} = useMoveToStage();
	const methods = useForm<{notifyCandidate: boolean}>({});
	const [selectedStageToBeMovedTo, setSelectedStageToBeMovedTo] = useState<{
		stageName: string;
		isUnsuccessful: boolean;
	}>({stageName: '', isUnsuccessful: false});
	const unsuccessfulStage = getUnsuccessfulStage();
	const {isJobseekerDeleted} = useInternalStages();

	return (
		<>
			{!isJobseekerDeleted && (
				<Flex
					w={isFullWidth ? '100%' : ''}
					wrap="wrap"
					direction={{xs: 'column', lg: 'row'}}
					gap="xs"
				>
					{children}
					{nextStageName && !disabled && (
						<Box ps={{base: 0, lg: 'xs'}}>
							<KbProtectedButton
								requiredPermissions={[
									USER_PERMISSIONS.MOVE_CANDIDATE_TO_NEXT_STAGE
								]}
								allowedUserTypes={[USER_TYPE.EMPLOYER]}
							>
								<KbButton
									schema={{
										fullWidth: isFullWidth,
										label: t('move_to', {
											stage: nextStageName
										}),
										disabled: loading
									}}
									onClick={() => {
										setSelectedStageToBeMovedTo({
											stageName: nextStageName,
											isUnsuccessful: false
										});
										setOpenMoveToStageModal(true);
									}}
								/>
							</KbProtectedButton>
						</Box>
					)}

					<KbModal
						modalSchema={{
							size: 'sm',
							growSubmitButtons: true,
							submitLabel: t('yes'),
							closeLabel: t('no')
						}}
						isModalFooterDisabled={loading}
						opened={openMoveToStageModal}
						setOpened={setOpenMoveToStageModal}
						onSubmitClick={methods.handleSubmit((data) =>
							handleSubmitMoveToStage({
								data,
								isUnsuccessfulStage:
									selectedStageToBeMovedTo.isUnsuccessful
							})
						)}
						allowedUserTypes={[USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]}
					>
						<FormProvider {...methods}>
							<form>
								<MoveToStageModalBody
									nextStage={
										selectedStageToBeMovedTo.stageName
									}
									error={error}
								></MoveToStageModalBody>
							</form>
						</FormProvider>
					</KbModal>

					{!disabled && (
						<KbProtectedButton
							requiredPermissions={[
								USER_PERMISSIONS.MOVE_CANDIDATE_TO_SUCCESSFUL_UNSUCCESSFUL_STAGES
							]}
							allowedUserTypes={[USER_TYPE.EMPLOYER]}
						>
							<KbButton
								schema={{
									variant: 'transparentDanger',
									fullWidth: isFullWidth,
									label: t('move_to_unsuccessful')
								}}
								onClick={() => {
									setOpenMoveToStageModal(true);
									setSelectedStageToBeMovedTo({
										stageName: unsuccessfulStage.name,
										isUnsuccessful: true
									});
								}}
							/>
						</KbProtectedButton>
					)}
				</Flex>
			)}
		</>
	);
};

export default HiringProcessActionStage;
