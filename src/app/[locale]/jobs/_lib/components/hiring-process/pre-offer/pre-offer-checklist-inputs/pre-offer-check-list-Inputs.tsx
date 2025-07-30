import {Box, Flex, Grid, GridCol, Text} from '@mantine/core';
import React, {useEffect, useState} from 'react';
import {FieldValues, FormProvider} from 'react-hook-form';
import {IChecklist} from '@jobs/_lib/models/stages.interface';
import {usePreOffer} from '../hooks/use-pre-offer';
import {
	checkIfMultiSelect,
	findTargetedCheckList,
	generateFormMethodPayload,
	getOnlyOneInChargeWithoutApprover
} from '../utils/pre-offer';
import PreOfferActions from '@jobs/_lib/components/hiring-process/pre-offer/pre-offer-actions/pre-offer-actions';
import PreOfferInChargeApproveUsers from '@jobs/_lib/components/hiring-process/pre-offer/pre-offer-in-charge-approve-users/pre-offer-in-charge-approve-users';
import {checkIfFileUploadAndGetUploadedFileId} from '@jobs/_lib/components/hiring-process/pre-offer/utils/file-upload-validations';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {
	InputSchema,
	KbInputsRenderer,
	KbBlockquoteMessage
} from '@bloovo/web-core/ui';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';

export const PreOfferCheckListInputs = ({
	inputSchema,
	category,
	stage,
	applicationId,
	checklistData,
	checklist,
	disabled = false
}: {
	inputSchema: InputSchema;
	category: string;
	stage: string;
	applicationId: string;
	checklistData?: IChecklist[];
	checklist: IChecklist;
	disabled?: boolean;
}): React.ReactNode => {
	const methods = useZodForm({
		inputSchema: [inputSchema],
		disabled: disabled
	});
	const {
		saveChecklistValue,
		error,
		saveCheckListValueError,
		acceptRejectChecklist
	} = usePreOffer();
	const [targetedCheckListData, setTargetedCheckListData] =
		useState<boolean>(false);
	const [inputSchemaData, setInputSchemaData] = useState<
		IChecklist | undefined
	>(undefined);
	const [inputValue, setInputValue] = useState<string | string[] | undefined>(
		undefined
	);
	const status = inputSchemaData?.status;
	const inputType = inputSchema.inputType;
	const isFileUpload = inputType === INPUT_TYPE.FILE_UPLOAD;
	const inputName = inputSchema.name;

	useEffect(() => {
		if (checklistData) {
			const targetedCheckListData = findTargetedCheckList({
				checklistData,
				targetedCheckListName: inputName,
				category
			});
			const formPayload = generateFormMethodPayload({
				targetedCheckList: targetedCheckListData,
				inputType
			});
			setInputSchemaData(targetedCheckListData);
			setTargetedCheckListData(!!targetedCheckListData);
			methods.reset(formPayload);
			const targetedCheckListAction = targetedCheckListData?.actions;
			if (targetedCheckListAction) {
				const checkListLatestValue =
					targetedCheckListAction[targetedCheckListAction?.length - 1]
						.value;
				const {checkListValue: inputValue} =
					checkIfFileUploadAndGetUploadedFileId({
						inputType,
						checkListLatestValue
					});
				setInputValue(inputValue as string | string[] | undefined);
			}
		}
	}, [checklistData]);

	const handleSubmit = async (data: FieldValues) => {
		saveChecklistValue({
			category,
			checklistName: inputName,
			stage,
			value: data[inputName],
			isNew: !targetedCheckListData,
			applicationId,
			checklistType: inputType,
			inputPreviousValue: inputValue,
			isMultiSelect: checkIfMultiSelect({inputSchema, inputType})
		});
	};

	const OnlyOneInChargeWithoutApprover = getOnlyOneInChargeWithoutApprover({
		checklist
	});

	return (
		<FormProvider {...methods}>
			<form onSubmit={methods.handleSubmit(handleSubmit)}>
				<Grid justify="space-between" align="center">
					<GridCol span={{xl: isFileUpload ? 12 : 4}}>
						<KbInputsRenderer
							inputSchema={inputSchema}
						></KbInputsRenderer>
					</GridCol>
				</Grid>

				{!!saveCheckListValueError?.message && (
					<Box mt="lg">
						<KbBlockquoteMessage>
							<Text c="danger.5">
								{saveCheckListValueError?.message}
							</Text>
						</KbBlockquoteMessage>
					</Box>
				)}

				{error?.errors.length && (
					<Box mt="lg">
						<KbBlockquoteMessage>
							<Text c="danger.5">
								{error.errors?.[0]?.error?.message}
							</Text>
						</KbBlockquoteMessage>
					</Box>
				)}
				<Flex
					wrap={{xs: 'wrap', xl: 'nowrap'}}
					justify="space-between"
					align={OnlyOneInChargeWithoutApprover ? 'normal' : 'end'}
					mt="md"
					rowGap="md"
				>
					<PreOfferInChargeApproveUsers
						status={status}
						level1Incharge={checklist.firstLevelIncharge}
						level2Incharge={checklist.secondLevelIncharge}
						approvers={checklist?.approvers}
						rejectionReason={inputSchemaData?.response?.reason}
					/>

					<PreOfferActions
						status={inputSchemaData?.status}
						inputSchema={inputSchema}
						inputSchemaData={inputSchemaData}
						disabled={disabled}
						applicationId={applicationId}
						stage={stage}
						valueData={inputValue}
						acceptRejectChecklist={acceptRejectChecklist}
					></PreOfferActions>
				</Flex>
			</form>
		</FormProvider>
	);
};
