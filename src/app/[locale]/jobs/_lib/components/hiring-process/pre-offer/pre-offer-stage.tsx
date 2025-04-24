import {Box, Card, Divider, Flex, Title} from '@mantine/core';
import {PreOfferCheckListInputs} from './pre-offer-checklist-inputs/pre-offer-check-list-Inputs';
import {usePreOffer} from './hooks/use-pre-offer';
import HiringProcessActionStage from '@jobs/_lib/components/hiring-process/hiring-process-action-stage/hiring-process-action-stage';
import React, {useEffect, useState} from 'react';
import {useInternalStages} from '../hooks/use-internal-stages';
import {ICategory} from '@jobs/_lib/models/stages.interface';
import PreOfferCheckListLabelWithStatus from '@jobs/_lib/components/hiring-process/pre-offer/pre-offer-check-list-label-with-status/pre-offer-check-list-label-with-status';
import {
	findTargetedCheckList,
	getFileUploadProperties,
	getStatus
} from '@jobs/_lib/components/hiring-process/pre-offer/utils/pre-offer';
import {isRequiredField} from '@core/utils/validations/schema-validations/form-schema.validation';
import {IJbStepperTab} from '@core/ui/components/jb-stepper/models/stepper-tab.interface';
import {getCheckListValidations} from '@jobs/_lib/components/hiring-process/pre-offer/utils/file-upload-validations';

const PreOfferStage = ({
	viewOnlyStage,
	activeTab
}: {
	viewOnlyStage?: boolean;
	activeTab: IJbStepperTab;
}): React.ReactNode => {
	const {data, setStageId, setApplicationId, preOfferChecklist} =
		usePreOffer();
	const {currentStage, applicationId, isJobseekerDeleted} =
		useInternalStages();
	useEffect(() => {
		if (applicationId && currentStage) {
			setStageId(activeTab?._id || currentStage.stage._id);
			setApplicationId(applicationId as string);
		}
	}, [applicationId, currentStage, activeTab]);

	useEffect(() => {
		setCategories(preOfferChecklist);
	}, [preOfferChecklist]);

	const [categories, setCategories] = useState<ICategory[] | undefined>();

	return (
		<Card>
			{categories?.map((category, indexCategory) => {
				return category?.checklists?.map((checklist, index) => {
					const sharedProps = {
						stage: category.stage,
						category: category._id,
						applicationId: applicationId as string,
						checklistData: data,
						checklist,
						disabled: viewOnlyStage || isJobseekerDeleted
					};
					const checkListStatus = findTargetedCheckList({
						checklistData: data,
						targetedCheckListName: checklist.name,
						category: category._id
					})?.status;
					const {isAccepted} = getStatus({status: checkListStatus});

					const fileUploadProperties = getFileUploadProperties({
						checklist
					});

					return (
						<Box key={`${category._id}-${checklist.name}`}>
							{index === 0 && (
								<Title order={6} mb="sm">
									{category?.name}
								</Title>
							)}
							<PreOfferCheckListLabelWithStatus
								label={checklist.name}
								required={isRequiredField({
									validations:
										checklist.inputDefinition.validations
								})}
								status={checkListStatus}
							></PreOfferCheckListLabelWithStatus>
							<PreOfferCheckListInputs
								{...sharedProps}
								inputSchema={{
									...checklist?.inputDefinition,
									...checklist?.inputDefinition.config,
									name: checklist.name,
									label: '',
									disabled:
										isAccepted ||
										viewOnlyStage ||
										isJobseekerDeleted,
									...fileUploadProperties,
									validations: getCheckListValidations({
										validations:
											checklist.inputDefinition
												.validations,
										inputType:
											checklist.inputDefinition.inputType
									})
								}}
							/>

							{
								//Check to ensure this item is not the last one in both category and category.checklists
								!(
									indexCategory + 1 == categories.length &&
									index + 1 == category.checklists.length
								) && <Divider my="md" />
							}
						</Box>
					);
				});
			})}
			{!viewOnlyStage && !isJobseekerDeleted && (
				<>
					<Divider my="md" mx="-lg" />
					<Flex justify="end">
						<HiringProcessActionStage />
					</Flex>
				</>
			)}
		</Card>
	);
};

export default PreOfferStage;
