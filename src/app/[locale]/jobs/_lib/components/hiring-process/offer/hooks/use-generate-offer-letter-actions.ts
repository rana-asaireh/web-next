import useError from '@/core/hooks/use-error';
import {Errors} from '@/core/models/error.class';
import {useEffect, useState} from 'react';
import {FieldValues, UseFormSetValue} from 'react-hook-form';
import {useUploadOffer} from './use-upload-offer';
import {useInternalStages} from '@jobs/_lib/components/hiring-process/hooks/use-internal-stages';
import {OfferType} from '@jobs/_lib/components/hiring-process/models/hiring-process.type';
import {revalidateOffersList} from '@jobs/_lib/utils/hiring-process/offer';
import {OFFER_TYPES} from '@jobs/_lib/constants/hiring-process';
import {revalidateByBaseApiKeys} from '@/core/utils/swr';
import {HIRING_PROCESS_API_LINKS} from '@jobs/_lib/constants/apis';
import {
	IGenerateOfferLetterActionsParams,
	IGenerateOfferLetterActionsReturn
} from '@jobs/_lib/models/hiring-process/offer.interface';
import {jbFetch} from '@core/utils/http/jb-fetch';
import {API_LINKS} from '@core/ui/components/jb-inputs/jb-file-input/constants/api';
import {IFileUploadResponse} from '@/core/ui/components/jb-inputs/jb-file-input/models/use-file-upload.interface';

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
			const {_id} = await jbFetch<IFileUploadResponse>(
				API_LINKS.FILE_UPLOAD_WITH_CONVERT_HTML_TO_PDF,
				{
					method: 'POST',
					payload: {
						html,
						fileName: currentActiveStageLabel
					}
				}
			);

			return _id;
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
