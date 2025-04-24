import {Stack, Text, Title} from '@mantine/core';
import {ReactNode} from 'react';
import OfferLettersDropdown from './offer-letters-dropdown';
import JbLabelValueMiniCard from '@/core/ui/components/jb-label-value-mini-card/jb-label-value-mini-card';
import {useLocale, useTranslations} from 'next-intl';
import JbButton from '@/core/ui/components/jb-button/jb-button';
import useOfferLetterDetails from '../hooks/use-offer-letter-details';
import {useFormContext} from 'react-hook-form';
import useGenerateOfferLetterActions from '../hooks/use-generate-offer-letter-actions';
import JbInputsRenderer from '@/core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import {getOfferLetterBaseSalarySchema} from '@jobs/_lib/utils/hiring-process/schemas/offer-letter-schema';
import {useInternalStages} from '@jobs/_lib/components/hiring-process/hooks/use-internal-stages';
import JbBlockquoteMessage from '@/core/ui/components/jb-blockquote-message/jb-blockquote-message';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {OfferType} from '@jobs/_lib/components/hiring-process/models/hiring-process.type';
import {getOfferLettersSideCardData} from '@jobs/_lib/utils/hiring-process/offer';
import JbModal from '@/core/ui/components/jb-modal/jb-modal';
import useBaseOfferSalaryModal from '../hooks/use-base-offer-salary-modal';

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
						<JbLabelValueMiniCard
							key={label}
							label={label}
							value={value}
						/>
					);
				})}

				<JbInputsRenderer
					inputSchema={getOfferLetterBaseSalarySchema({t})}
					onInputChange={handleBaseSalaryChange}
				/>
				<Stack mt="xl">
					{error?.message && (
						<JbBlockquoteMessage>
							<Text c={LAYOUT_COLORS.DANGER_COLOR}>
								{error?.message}
							</Text>
						</JbBlockquoteMessage>
					)}
					{!isOfferVariableReplaced && (
						<JbButton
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
						<JbButton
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
			<JbModal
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
			>
				<Text>{t('your_changes_lost_message')}</Text>
			</JbModal>
		</>
	);
};

export default OfferLetterDetails;
