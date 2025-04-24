import {Errors} from '@/core/models/error.class';
import {ITranslations} from '@core/ui/components/models/translation.interface';
import {IFileResponseWithInfo} from '@core/models/api-response.interface';
import {FieldValues, UseFormSetValue, UseFormWatch} from 'react-hook-form';
import {OfferType} from '@jobs/_lib/components/hiring-process/models/hiring-process.type';

export interface IOfferPayload {
	jobApplication: string;
	offerFile: string;
	offerLetter?: string;
}

export interface IOffer {
	_id: string;
	createdBy: string;
	deleted: boolean;
	jobApplication: string;
	jobPost: string;
	jobseeker: string;
	stage: string;
	offerFile: IFileResponseWithInfo;
	active: boolean;
	createdAt: string;
	updatedAt: string;
	status: IStatus;
	reason?: string;
	updatedBy: string;
	signedOfferFile: IFileResponseWithInfo;
}
export interface IStatus {
	_id: string;
	createdAt: string;
	updatedAt: string;
	name: string;
	translations: ITranslations;
}

export interface IGenerateOfferLetterActionsReturn {
	offerLetterId: string;
	isOfferVariableReplaced: boolean;
	isGenerateOfferLetter: boolean;
	error: Errors | null;
	setIsOfferVariableReplaced: React.Dispatch<React.SetStateAction<boolean>>;
	handleOfferLetterVariablesReplacement: ({
		newOfferLetterContent,
		setValue
	}: {
		newOfferLetterContent: string;
		setValue: UseFormSetValue<FieldValues>;
	}) => void;
	handleConvertOfferLetterToPdf: ({
		offerLetterContent
	}: {
		offerLetterContent: string;
	}) => void;
}

export interface IGenerateOfferLetterActionsParams {
	watch: UseFormWatch<FieldValues>;
	setValue: UseFormSetValue<FieldValues>;
	setIsRegeneratingMode?: React.Dispatch<React.SetStateAction<boolean>>;
	changeOfferTypeTab?: (offerType: OfferType) => void;
	currentActiveStageLabel: string;
}
