import {Stack, Text, Title} from '@mantine/core';
import {ReactNode} from 'react';
import OfferLettersDropdown from './offer-letters-dropdown';
import {useLocale, useTranslations} from 'next-intl';
import useOfferLetterDetails from '../hooks/use-offer-letter-details';
import {useFormContext} from 'react-hook-form';
import useGenerateOfferLetterActions from '../hooks/use-generate-offer-letter-actions';
import {getOfferLetterBaseSalarySchema} from '@jobs/_lib/utils/hiring-process/schemas/offer-letter-schema';
import {useInternalStages} from '@jobs/_lib/components/hiring-process/hooks/use-internal-stages';
import {OfferType} from '@jobs/_lib/components/hiring-process/models/hiring-process.type';
import {getOfferLettersSideCardData} from '@jobs/_lib/utils/hiring-process/offer';
import useBaseOfferSalaryModal from '../hooks/use-base-offer-salary-modal';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {
	KbLabelValueMiniCard,
	KbInputsRenderer,
	KbBlockquoteMessage,
	KbButton,
	KbModal
} from '@bloovo/web-core/ui';
import {USER_TYPE} from '@users/_lib/models/user.enum';

const OfferLetterDetails = ({
	setIsRegeneratingMode,
	changeOfferTypeTab,
	handleSelectedOfferLetter
}: {
	setIsRegeneratingMode?: React.Dispatch<React.SetStateAction<boolean>>;
	changeOfferTypeTab?: (offerType: OfferType) => void;
	handleSelectedOfferLetter?: ({
		offerLetterContent
	}: {
		offerLetterContent?: string;
	}) => void;
}): ReactNode => {
	const t = useTranslations('hiring_process');
	const locale = useLocale();
	const {applicant, jobPost, currentActiveStageLabel} = useInternalStages();
	const {watch, setValue} = useFormContext();
	const {
		selectedOfferLetterContent,
		isGenerateButtonDisabled,
		isReplaceButtonDisabled,
		handleReplaceVariablesPlaceholders
	} = useOfferLetterDetails({watch});
	const {
		isOfferVariableReplaced,
		isGenerateOfferLetter,
		error,
		handleOfferLetterVariablesReplacement,
		handleConvertOfferLetterToPdf,
		setIsOfferVariableReplaced
	} = useGenerateOfferLetterActions({
		watch,
		setValue,
		setIsRegeneratingMode,
		changeOfferTypeTab,
		currentActiveStageLabel
	});

	const {isModalOpen, handleBaseSalaryChange, handleModalClose} =
		useBaseOfferSalaryModal({isOfferVariableReplaced});

	return (
		<>
			<Title order={6}>
				{t('offer_letter_stage_details', {
					offerStageName: currentActiveStageLabel
				})}
			</Title>
			<Stack mt="lg">
				<OfferLettersDropdown />

				{getOfferLettersSideCardData({
					applicant,
					jobPost,
					locale,
					t
				})?.map(({label, value}) => {
					return (
						<KbLabelValueMiniCard
							key={label}
							label={label}
							value={value}
						/>
					);
				})}

				<KbInputsRenderer
					inputSchema={getOfferLetterBaseSalarySchema({t})}
					onInputChange={handleBaseSalaryChange}
				/>
				<Stack mt="xl">
					{error?.message && (
						<KbBlockquoteMessage>
							<Text c={LAYOUT_COLORS.DANGER_COLOR}>
								{error?.message}
							</Text>
						</KbBlockquoteMessage>
					)}
					{!isOfferVariableReplaced && (
						<KbButton
							schema={{
								label: t('replace_variables_preview'),
								fullWidth: true,
								variant: 'default',
								disabled: isReplaceButtonDisabled
							}}
							onClick={() =>
								handleOfferLetterVariablesReplacement({
									newOfferLetterContent:
										handleReplaceVariablesPlaceholders({
											content:
												selectedOfferLetterContent as string
										}),
									setValue
								})
							}
						/>
					)}
					{isOfferVariableReplaced && (
						<KbButton
							schema={{
								label: t('generate_and_share'),
								fullWidth: true,
								disabled: isGenerateButtonDisabled,
								loading: isGenerateOfferLetter
							}}
							onClick={() =>
								handleConvertOfferLetterToPdf({
									offerLetterContent:
										selectedOfferLetterContent as string
								})
							}
						/>
					)}
				</Stack>
			</Stack>
			<KbModal
				modalSchema={{
					size: 'sm',
					growSubmitButtons: true,
					title: t('your_changes_lost'),
					submitLabel: t('submit'),
					closeLabel: t('cancel')
				}}
				opened={isModalOpen}
				setOpened={handleModalClose}
				onSubmitClick={() => {
					if (handleSelectedOfferLetter) {
						handleSelectedOfferLetter({});
					}
					setIsOfferVariableReplaced(false);
					handleModalClose();
				}}
				allowedUserTypes={[USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]}
			>
				<Text>{t('your_changes_lost_message')}</Text>
			</KbModal>
		</>
	);
};

export default OfferLetterDetails;
