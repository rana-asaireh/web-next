'use client';

import {
	Box,
	Card,
	Divider,
	Flex,
	Stack,
	Tabs,
	TabsPanel,
	Text
} from '@mantine/core';
import OfferLetter from './offer-letter/offer-letter';
import {useTranslations} from 'next-intl';
import {FormProvider} from 'react-hook-form';
import {getOfferUploadSchema} from '@jobs/_lib/utils/hiring-process/schemas/offer-upload-schema';
import OfferUploadForm from './offer-upload/offer-upload-form';
import {getOfferLetterEditorSchema} from '@jobs/_lib/utils/hiring-process/schemas/offer-letter-schema';
import OfferTypeSelector from './offer-type-selector/offer-type-selector';
import useOfferType from './hooks/use-offer-type';
import HiringProcessActionStage from '@jobs/_lib/components/hiring-process/hiring-process-action-stage/hiring-process-action-stage';
import {useUploadOffer} from './hooks/use-upload-offer';
import {useOffersList} from './hooks/use-offers-list';
import OffersList from './offers-list/offers-list';
import {useInternalStages} from '@jobs/_lib/components/hiring-process/hooks/use-internal-stages';
import React from 'react';
import {OfferType} from '../models/hiring-process.type';
import RegenerateOfferConfirmationModal from './regenerate-offer-confirmation-modal/regenerate-offer-confirmation-modal';
import useRegenerateModal from './hooks/use-regenerate-modal';
import {IOffer} from '@jobs/_lib/models/hiring-process/offer.interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import KbProtectedButton from '@core-adapter/_lib/components/kb-protected-button/kb-protected-button';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {
	IKbStepperTab,
	KbBlockquoteMessage,
	KbButton
} from '@bloovo/web-core/ui';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';

const OfferStage = ({
	viewOnlyStage,
	activeTab
}: {
	viewOnlyStage?: boolean;
	activeTab: IKbStepperTab;
}): React.ReactNode => {
	const t = useTranslations('hiring_process');
	const {currentStage, isJobseekerDeleted} = useInternalStages();
	const {offerType, handleOfferTypeChange} = useOfferType();
	const {loading, isSharing, error, submitOffer, shareOfferWithCandidate} =
		useUploadOffer();
	const {
		revalidateOffers,
		setIsRegeneratingMode,
		isRegeneratingMode,
		offers,
		loadingOffers,
		hasAcceptedOffer
	} = useOffersList({
		currentStage,
		activeTab
	});
	const offerUploadSchema = getOfferUploadSchema({t});
	const offerLetterEditorSchema = getOfferLetterEditorSchema();

	const methods = useZodForm({
		inputSchema: [...offerUploadSchema, ...offerLetterEditorSchema],
		disabled: viewOnlyStage || isJobseekerDeleted
	});

	const offerFile = methods.watch('offerFile');
	const activeOffer = offers?.[0];
	const isShareLabel = offers?.length && !activeOffer?.status;
	const isShareWithCandidateDisabled =
		loading || !offerFile || viewOnlyStage || isJobseekerDeleted;

	const regenerateOffer = async (): Promise<void> => {
		if (isShareLabel) {
			await shareOfferWithCandidate({
				offerId: activeOffer?._id as string
			});
			revalidateOffers();
		} else {
			setIsRegeneratingMode(true);
		}
	};

	const handleSubmittingOffer = async (): Promise<IOffer | null> => {
		const offer = await submitOffer({
			offerFile: offerFile
		});
		revalidateOffers();

		return offer;
	};

	const {isModalOpen, handleModalOpen, handleModalClose, handleModalSubmit} =
		useRegenerateModal({
			regenerateOfferCallback: handleSubmittingOffer,
			resetFileInput: () => methods.setValue('offerFile', null),
			exitRegeneratingMode: () => setIsRegeneratingMode(false)
		});

	const onSubmit = async () => {
		if (!isRegeneratingMode) {
			await handleSubmittingOffer();
			methods.setValue('offerFile', null);
		} else {
			handleModalOpen();
		}
	};

	const changeOfferTypeTab = (offerType: OfferType) => {
		handleOfferTypeChange(offerType);
		methods.reset({
			offerFile: null,
			offer_letter: '',
			offer_letter_template: undefined,
			offer_letter_base_salary: ''
		});
	};

	return (
		<Card>
			<FormProvider {...methods}>
				<form onSubmit={methods.handleSubmit(onSubmit)}>
					<Stack>
						{(!offers?.length || isRegeneratingMode) && (
							<>
								<OfferTypeSelector
									offerType={offerType.offerType}
									onOfferTypeChange={changeOfferTypeTab}
									disabled={
										viewOnlyStage || isJobseekerDeleted
									}
								/>
								<Divider my="sm" mx="-lg" />
								<Tabs value={offerType.offerType}>
									<TabsPanel pb="lg" value="file">
										{error?.message && (
											<Box mt="lg">
												<KbBlockquoteMessage>
													<Text c="danger.5">
														{error?.message}
													</Text>
												</KbBlockquoteMessage>
											</Box>
										)}
										<OfferUploadForm
											offerUploadSchema={
												offerUploadSchema
											}
										/>
									</TabsPanel>
									<TabsPanel pb="lg" value="letter">
										<OfferLetter
											offerType={offerType.offerType}
											offerLetterEditorSchema={
												offerLetterEditorSchema
											}
											setIsRegeneratingMode={
												setIsRegeneratingMode
											}
											changeOfferTypeTab={
												changeOfferTypeTab
											}
										/>
									</TabsPanel>
								</Tabs>
							</>
						)}
						{!!offers?.length && !isRegeneratingMode && (
							<OffersList offers={offers} />
						)}
						{!viewOnlyStage && !isJobseekerDeleted && (
							<Divider mx="-lg" />
						)}
						<Flex justify="flex-end">
							{!viewOnlyStage && !isJobseekerDeleted && (
								<HiringProcessActionStage>
									{isRegeneratingMode && (
										<KbButton
											schema={{
												label: t(
													'cancel_the_regenerating'
												),
												fullWidth: false,
												variant: 'default'
											}}
											onClick={(event) => {
												event.preventDefault();
												methods.reset();
												setIsRegeneratingMode(false);
											}}
										/>
									)}
									{(!offers?.length ||
										isRegeneratingMode) && (
										<KbProtectedButton
											requiredPermissions={[
												USER_PERMISSIONS.SHARE_OFFER
											]}
											allowedUserTypes={[
												USER_TYPE.EMPLOYER
											]}
										>
											<KbButton
												schema={{
													type: 'submit',
													label: t(
														'share_with_candidate'
													),
													fullWidth: false,
													variant: 'default',
													loading: loading,
													disabled:
														isShareWithCandidateDisabled
												}}
											/>
										</KbProtectedButton>
									)}
									{!hasAcceptedOffer &&
										!isRegeneratingMode &&
										!!offers?.length && (
										<KbProtectedButton
											requiredPermissions={[
												USER_PERMISSIONS.SHARE_OFFER,
												USER_PERMISSIONS.RE_SHARE_OFFER
											]}
											allowedUserTypes={[
												USER_TYPE.EMPLOYER
											]}
										>
											<KbButton
												schema={{
													label: isShareLabel
														? t(
															'share_with_candidate'
														)
														: t(
															'regenerate_offer'
														),
													fullWidth: false,
													variant: 'default',
													loading:
															isSharing ||
															loadingOffers,
													disabled:
															viewOnlyStage ||
															isJobseekerDeleted
												}}
												onClick={(event) => {
													event.preventDefault();
													regenerateOffer();
												}}
											/>
										</KbProtectedButton>
									)}
								</HiringProcessActionStage>
							)}
						</Flex>
					</Stack>
					<RegenerateOfferConfirmationModal
						isModalOpen={isModalOpen}
						handleModalClose={handleModalClose}
						handleModalSubmit={handleModalSubmit}
					/>
				</form>
			</FormProvider>
		</Card>
	);
};

export default OfferStage;
