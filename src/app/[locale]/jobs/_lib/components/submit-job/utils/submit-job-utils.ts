import {AppRouterInstance} from 'next/dist/shared/lib/app-router-context.shared-runtime';
import {FieldValues} from 'react-hook-form';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {JOB_STATUS} from '@jobs/_lib/constants/constants';
import {getFieldTranslation, kbFetch} from '@bloovo/web-core/utils';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';

export const submitCreateDraftRequest = async ({
	data,
	status
}: {
	data: FieldValues;
	status?: string;
}): Promise<unknown> => {
	return await kbFetch(JOBS_API_LINKS.CREATE_DRAFT_JOB, {
		method: 'POST',
		payload: {...data, jobStatus: status}
	});
};

export const revalidateJobList = ({
	keysToRevalidate,
	router,
	revalidate = false
}: {
	router?: AppRouterInstance;
	keysToRevalidate: string[];
	revalidate?: boolean;
}): void => {
	revalidateByBaseApiKeys({keysToRevalidate, revalidate}).then(() => {
		router?.back();
	});
};

export const dataValueMapper = <T>({
	selectedDataToView,
	publishedData,
	draftData
}: {
	selectedDataToView: 'Published' | 'Draft';
	publishedData: T;
	draftData: T;
}): T => {
	return selectedDataToView === JOB_STATUS.PUBLISHED
		? publishedData
		: draftData;
};

// Match business request to disable main action buttons when the job is published and the form data is not changed.
export const getPublishJobLabel = ({
	isMainActionButtonsDisabled,
	jobStatus,
	t
}: {
	isMainActionButtonsDisabled: boolean;
	jobStatus?: string;
	t: ITranslateFunction;
}): string =>
	isMainActionButtonsDisabled || jobStatus === JOB_STATUS.DRAFT
		? t('publish_now')
		: t('update_publish_now');

export const getMainActionButtonsStatus = ({
	dirtyFields,
	jobStatus,
	dataToView
}: {
	dirtyFields: FieldValues;
	jobStatus?: string;
	dataToView: 'Published' | 'Draft';
}): boolean =>
	!Object.keys(dirtyFields).length &&
	jobStatus === JOB_STATUS.PUBLISHED &&
	dataToView !== 'Draft';

export const getIsUnsavedChanges = ({
	formData
}: {
	formData?: FieldValues;
}): boolean => {
	const jobStatusEmployer = getFieldTranslation({
		field: formData?.data?.jobStatus,
		locale: 'EN'
	});

	return (
		formData?.data?.unsavedChanges &&
		(jobStatusEmployer === JOB_STATUS.PUBLISHED ||
			jobStatusEmployer === JOB_STATUS.EXPIRED)
	);
};
