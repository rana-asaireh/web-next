import {IJobSubmitResponse} from '@jobs/_lib/models/job-submit.type';
import {SetStateAction} from 'react';
import {FieldValues} from 'react-hook-form';
import {AppRouterInstance} from 'next/dist/shared/lib/app-router-context.shared-runtime';
import {ITranslatedEntity} from '@bloovo/web-core/ui';
import {Errors} from '@bloovo/web-core/models';

export interface IUseEditJobInterface {
	loading: boolean;
	error: Errors | null;
	data: {data: IJobSubmitResponse} | undefined;
	unsavedChangesData: IJobSubmitResponse | undefined;
	selectedDataToView: 'Published' | 'Draft';
	ignoredValidation: string[];
	preserveValidations: string[];
	toggleSelectedDataToView: (
		value?: SetStateAction<'Published' | 'Draft'> | undefined
	) => void;
	handleEditJob: ({
		data,
		jobStatus,
		statusName,
		router,
		jobPostId
	}: {
		data: FieldValues;
		jobStatus?: ITranslatedEntity[];
		statusName: string;
		router: AppRouterInstance;
		jobPostId: string;
	}) => Promise<void>;
	handleDraftJob: ({
		data,
		jobStatus,
		statusName,
		router,
		jobPostId
	}: {
		data: FieldValues;

		jobStatus?: ITranslatedEntity[];
		statusName: string;
		router: AppRouterInstance;
		jobPostId: string;
	}) => Promise<void>;
	setValidationBasedOnDirtyValue: ({
		additionalIgnored,
		isStartDateDirty,
		submitType,
		startDate
	}: {
		additionalIgnored?: string[];
		isStartDateDirty: boolean;
		submitType?: string;
		startDate?: string | Date;
	}) => void;
}
