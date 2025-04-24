import React, {ReactNode} from 'react';
import {Grid, GridCol} from '@mantine/core';
import JbButton from '@core/ui/components/jb-button/jb-button';
import PreOfferReject from '@jobs/_lib/components/hiring-process/pre-offer/pre-offer-incharge-upload/pre-offer-reject/pre-offer-reject';
import {useTranslations} from 'next-intl';
import {InputSchema} from '@core/ui/components/models/input-base.type';
import {usePreOffer} from '@jobs/_lib/components/hiring-process/pre-offer/hooks/use-pre-offer';
import usePreOfferReject from '@jobs/_lib/components/hiring-process/pre-offer/hooks/use-pre-offer-reject';
import {IChecklist} from '@jobs/_lib/models/stages.interface';
import {PRE_OFFER_STATUS} from '@jobs/_lib/constants/constants';
import {getStatus} from '@jobs/_lib/components/hiring-process/pre-offer/utils/pre-offer';
import {INPUT_TYPE} from '@core/constants/inputs.constant';
import {PreOfferStatusType} from '@jobs/_lib/components/hiring-process/models/hiring-process.type';

const PreOfferActions = ({
	status,
	inputSchema,
	inputSchemaData,
	applicationId,
	stage,
	valueData,
	disabled = false,
	acceptRejectChecklist
}: {
	status?: keyof typeof PRE_OFFER_STATUS;
	inputSchema: InputSchema;
	inputSchemaData?: IChecklist;
	applicationId: string;
	stage: string;
	valueData?: string | string[];
	disabled?: boolean;
	acceptRejectChecklist: ({
		id,
		applicationId,
		stageId,
		checklistName
	}: {
		id?: string;
		applicationId: string;
		stageId: string;
		status: PreOfferStatusType;
		reason?: string;
		checklistName: string;
	}) => void;
}): ReactNode => {
	const t = useTranslations('hiring_process');
	const {loading} = usePreOffer();
	const {setOpenRejectModal, openRejectModal} = usePreOfferReject();
	const {isWaiting, isAccepted} = getStatus({status});
	const checklistName = inputSchema.name;

	// Hide save button on success and on waiting for approval except for file upload.
	const canShowSaveButton =
		!isAccepted &&
		(!isWaiting || inputSchema.inputType === INPUT_TYPE.FILE_UPLOAD);

	return (
		<Grid justify="end" w="100%">
			{canShowSaveButton && (
				<Grid.Col
					span={{
						xl: 2.7
					}}
				>
					<JbButton
						schema={{
							label: t('save'),
							fullWidth: true,
							variant: 'default',
							type: 'submit',
							disabled: loading || disabled
						}}
					></JbButton>
				</Grid.Col>
			)}
			{isWaiting && (
				<>
					<GridCol span={{xl: 2.7}}>
						<JbButton
							schema={{
								label: t('reject'),
								fullWidth: true,
								variant: 'transparentDanger',
								disabled: loading || disabled
							}}
							onClick={() => setOpenRejectModal(true)}
						></JbButton>
					</GridCol>

					<GridCol
						span={{
							xl: 2.7
						}}
					>
						<JbButton
							schema={{
								label: t('approve'),
								fullWidth: true,
								disabled: loading || disabled
							}}
							onClick={() =>
								acceptRejectChecklist({
									id: inputSchemaData?._id,
									applicationId: applicationId,
									stageId: stage,
									status: PRE_OFFER_STATUS.ACCEPTED as 'ACCEPTED',
									checklistName
								})
							}
						></JbButton>
					</GridCol>
				</>
			)}

			<PreOfferReject
				openRejectModal={openRejectModal}
				setOpenRejectModal={setOpenRejectModal}
				onReject={(data: {reason: string}) => {
					acceptRejectChecklist({
						id: inputSchemaData?._id,
						applicationId,
						stageId: stage,
						status: PRE_OFFER_STATUS.REJECTED as 'REJECTED',
						reason: data?.reason,
						checklistName
					});
					setOpenRejectModal(false);
				}}
				checkListSchema={inputSchema}
				checkListValue={valueData}
			></PreOfferReject>
		</Grid>
	);
};

export default PreOfferActions;
