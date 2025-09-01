import {useEffect, useState} from 'react';
import {FieldValues, UseFormSetValue} from 'react-hook-form';
import {useUploadOffer} from './use-upload-offer';
import {useInternalStages} from '@jobs/_lib/components/hiring-process/hooks/use-internal-stages';
import {OfferType} from '@jobs/_lib/components/hiring-process/models/hiring-process.type';
import {revalidateOffersList} from '@jobs/_lib/utils/hiring-process/offer';
import {OFFER_TYPES} from '@jobs/_lib/constants/hiring-process';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {HIRING_PROCESS_API_LINKS} from '@jobs/_lib/constants/apis';
import {
	IGenerateOfferLetterActionsParams,
	IGenerateOfferLetterActionsReturn
} from '@jobs/_lib/models/hiring-process/offer.interface';
import {useError} from '@bloovo/web-core/hooks';
import {IFileUploadResponse, API_LINKS} from '@bloovo/web-core/inputs';
import {Errors} from '@bloovo/web-core/models';
import {kbFetch} from '@bloovo/web-core/utils';

const useGenerateOfferLetterActions = ({
	watch,
	setValue,
	setIsRegeneratingMode,
	changeOfferTypeTab,
	currentActiveStageLabel
}: IGenerateOfferLetterActionsParams): IGenerateOfferLetterActionsReturn => {
	const {error, setErrors, resetErrors} = useError();
	const [isOfferVariableReplaced, setIsOfferVariableReplaced] =
		useState(false);
	const [isGenerateOfferLetter, setIsGenerateOfferLetter] = useState(false);
	const {submitOffer} = useUploadOffer();
	const {currentStage, applicationId} = useInternalStages();
	const offerLetterId = watch('offer_letter_template');

	useEffect(() => {
		setIsOfferVariableReplaced(false);
		setValue('offer_letter', '');
	}, [offerLetterId]);

	const fileUploadWithConvertHtmlToPdf = async ({
		html
	}: {
		html: string;
	}): Promise<string> => {
		try {
			const {_id} = await kbFetch<IFileUploadResponse>(
				API_LINKS.FILE_UPLOAD_WITH_CONVERT_HTML_TO_PDF,
				{
					method: 'POST',
					payload: {
						html,
						fileName: currentActiveStageLabel
					}
				}
			);

			return _id || ''; // TODO: i did this because it causes lint error, please check whats changed in core package..
		} catch (error) {
			setErrors(error as Errors);

			return '';
		}
	};

	const handleOfferLetterVariablesReplacement = ({
		newOfferLetterContent = '',
		setValue
	}: {
		newOfferLetterContent: string;
		setValue: UseFormSetValue<FieldValues>;
	}): void => {
		setValue('offer_letter', newOfferLetterContent);
		setIsOfferVariableReplaced(true);
	};

	const handleConvertOfferLetterToPdf = async ({
		offerLetterContent
	}: {
		offerLetterContent: string;
	}): Promise<void> => {
		resetErrors();
		setIsGenerateOfferLetter(true);
		try {
			const offerFile = await fileUploadWithConvertHtmlToPdf({
				html: offerLetterContent
			});
			await submitOffer({offerFile, offerLetterId});
			await revalidateOffersList({
				applicationId: applicationId as string,
				currentStageId: currentStage?.stage?._id as string
			});
			await revalidateByBaseApiKeys({
				keysToRevalidate: [
					`${HIRING_PROCESS_API_LINKS.PROCESS_LOGS}`.replace(
						'{application-id}',
						applicationId as string
					)
				]
			});
			if (changeOfferTypeTab) {
				changeOfferTypeTab(OFFER_TYPES.FILE as OfferType);
			}
			if (setIsRegeneratingMode) {
				setIsRegeneratingMode(false);
			}
		} catch (error) {
			setErrors(error as Errors);
		} finally {
			setIsOfferVariableReplaced(false);
			setIsGenerateOfferLetter(false);
			setValue('offer_letter_base_salary', '');
		}
	};

	return {
		offerLetterId,
		isOfferVariableReplaced,
		isGenerateOfferLetter,
		error,
		setIsOfferVariableReplaced,
		handleOfferLetterVariablesReplacement,
		handleConvertOfferLetterToPdf
	};
};

export default useGenerateOfferLetterActions;
