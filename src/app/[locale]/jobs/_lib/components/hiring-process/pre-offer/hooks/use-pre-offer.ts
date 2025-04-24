import {PRE_OFFER_STATUS} from '@jobs/_lib/constants/constants';
import {
	HIRING_PROCESS_API_LINKS,
	JOBS_API_LINKS
} from '@jobs/_lib/constants/apis';
import {
	ICategory,
	IChecklist,
	IStage,
	IStageClone
} from '@jobs/_lib/models/stages.interface';
import useJbFetch from '@hooks/use-jb-fetch';
import {Dispatch, SetStateAction, useState} from 'react';
import {jbFetch} from '@/core/utils/http/jb-fetch';
import {mutate} from 'swr';
import {useTranslations} from 'next-intl';
import {showSuccessToast} from '@core/utils/notifications';
import {revalidateJobApplication} from '@jobs/_lib/utils/hiring-process/hiring-process';
import {revalidateProcessLogs} from '@jobs/_lib/utils/hiring-process/offer';
import {revalidateByExactMatchApiKeys} from '@/core/utils/swr';
import {convertLookupAndDropDownListValueToArray} from '@jobs/_lib/components/hiring-process/pre-offer/utils/pre-offer';
import {InputType} from '@core/ui/components/models/input-base.type';
import {Errors} from '@core/models/error.class';
import {INPUT_TYPE} from '@core/constants/inputs.constant';
import {PreOfferStatusType} from '@jobs/_lib/components/hiring-process/models/hiring-process.type';

export const usePreOffer = (): {
	data?: IChecklist[];
	preOfferChecklist?: ICategory[];
	error: Errors | null;
	loading: boolean;
	saveCheckListValueError: Error | null;
	getChecklistCategories: ({
		currentStage,
		stagesClone
	}: {
		currentStage?: IStage;
		stagesClone?: IStageClone[];
	}) => ICategory[] | undefined;
	setApplicationId: Dispatch<SetStateAction<string | undefined>>;
	setStageId: Dispatch<SetStateAction<string | undefined>>;
	refreshCheckListValue: ({
		applicationId,
		stageId
	}: {
		applicationId: string;
		stageId: string;
	}) => void;
	saveChecklistValue: ({
		category,
		checklistName,
		stage,
		value,
		isNew,
		applicationId,
		checklistType,
		isMultiSelect,
		inputPreviousValue
	}: {
		category: string;
		checklistName: string;
		stage: string;
		value: unknown;
		isNew: boolean;
		checklistType?: InputType;
		applicationId: string;
		isMultiSelect?: boolean;
		inputPreviousValue?: unknown;
	}) => void;
	acceptRejectChecklist: ({
		id,
		applicationId,
		stageId,
		checklistName
	}: {
		id?: string;
		applicationId: string;
		stageId: string;
		status: PreOfferStatusType;
		reason?: string;
		checklistName: string;
	}) => void;
} => {
	const t = useTranslations('hiring_process');
	const [applicationId, setApplicationId] = useState<string | undefined>();
	const [stageId, setStageId] = useState<string | undefined>();
	const [loading, setLoading] = useState<boolean>(false);
	const {data, error} = useJbFetch<IChecklist[]>({
		url: JOBS_API_LINKS.GET_PRE_OFFER_CHECKLIST_VALUES.replace(
			'{stage}',
			stageId ?? ''
		).replace('{id}', applicationId ?? ''),
		shouldHitApi: !!(applicationId && stageId)
	});

	const [saveCheckListValueError, setSaveCheckListValueError] =
		useState<Error | null>(null);

	const getChecklistCategories = ({
		currentStage,
		stagesClone
	}: {
		currentStage?: IStage;
		stagesClone?: IStageClone[];
	}): ICategory[] | undefined => {
		return stagesClone?.find(
			(stageClone) => stageClone?._id === currentStage?.stage?._id
		)?.categories;
	};

	const {data: preOfferChecklist, error: errorOfferChecklist} = useJbFetch<
		ICategory[]
	>({
		url: JOBS_API_LINKS.GET_PRE_OFFER_CHECKLISTS.replace(
			'{id}',
			stageId ?? ''
		),
		shouldHitApi: !!stageId
	});

	function handleErrorMessages({error}: {error: unknown}) {
		const errorObject = error as Errors;
		if (Array.isArray(errorObject?.errors)) {
			setSaveCheckListValueError({
				name: errorObject.name,
				message: errorObject?.errors?.[0]?.error.message
			});
		} else {
			setSaveCheckListValueError(errorObject);
		}
	}

	const saveChecklistValue = async ({
		category,
		checklistName,
		stage,
		value,
		isNew,
		checklistType,
		applicationId,
		isMultiSelect,
		inputPreviousValue
	}: {
		category: string;
		checklistName: string;
		stage: string;
		value: unknown;
		isNew: boolean;
		checklistType?: InputType;
		applicationId: string;
		isMultiSelect?: boolean;
		inputPreviousValue?: unknown;
	}): Promise<void> => {
		setLoading(true);
		setSaveCheckListValueError(null);
		try {
			checkIfUserUploadedDifferentFile({
				currentValue: value,
				previousValue: inputPreviousValue,
				checklistType,
				isNew
			});

			checkIfUserUploadedFile({
				currentValue: value,
				previousValue: inputPreviousValue,
				checklistType,
				isNew
			});

			value = convertLookupAndDropDownListValueToArray({
				checklistType,
				isMultiSelect,
				value
			});
			await jbFetch(
				JOBS_API_LINKS.SET_PRE_OFFER_CHECKLIST_VALUES.replace(
					'{id}',
					applicationId
				),
				{
					method: 'PUT',
					payload: {
						category,
						checklistName,
						stage,
						value,
						isNew
					}
				}
			);
			refreshCheckListValue({applicationId, stageId: stage});
			revalidateJobApplication({applicationId});
			revalidateProcessLogs({applicationId});
			showSuccessToast({
				t,
				title: t('action_submitted_title'),
				message: t('action_submitted_message', {checklistName})
			});
		} catch (error) {
			handleErrorMessages({error});
		} finally {
			setLoading(false);
			revalidateByExactMatchApiKeys({
				keysToRevalidate: [
					`${HIRING_PROCESS_API_LINKS.GET_DOCUMENTS}?jobApplication=${applicationId}`
				]
			});
		}
	};

	const refreshCheckListValue = ({
		applicationId,
		stageId
	}: {
		applicationId: string;
		stageId: string;
	}): void => {
		mutate(
			JOBS_API_LINKS.GET_PRE_OFFER_CHECKLIST_VALUES.replace(
				'{stage}',
				stageId ?? ''
			).replace('{id}', applicationId ?? '')
		);
	};

	const acceptRejectChecklist = async ({
		id,
		applicationId,
		stageId,
		status,
		reason,
		checklistName
	}: {
		id?: string;
		applicationId: string;
		stageId: string;
		status: PreOfferStatusType;
		reason?: string;
		checklistName: string;
	}) => {
		if (id) {
			setLoading(true);
			setSaveCheckListValueError(null);
			try {
				await jbFetch(
					JOBS_API_LINKS.ACCEPT_REJECT_CHECKLIST.replace('{id}', id),
					{
						method: 'PUT',
						payload: {
							status,
							reason,
							currentStage: stageId
						}
					}
				);
				refreshCheckListValue({applicationId, stageId});
				showNotification({status, checklistName});
			} catch (error) {
				handleErrorMessages({error});
			} finally {
				setLoading(false);
			}
		}
	};

	const showNotification = ({
		status,
		checklistName
	}: {
		status: PreOfferStatusType;
		checklistName: string;
	}) => {
		const toasterTitle =
			status == PRE_OFFER_STATUS.ACCEPTED
				? 'action_accepted_title'
				: 'action_rejected_title';
		const toasterMessage =
			status == PRE_OFFER_STATUS.ACCEPTED
				? 'action_accepted_message'
				: 'action_rejected_message';
		showSuccessToast({
			t,
			title: t(toasterTitle),
			message: t(toasterMessage, {checklistName})
		});
	};

	const checkIfUserUploadedDifferentFile = ({
		currentValue,
		previousValue,
		checklistType,
		isNew
	}: {
		currentValue: unknown;
		previousValue: unknown;
		checklistType?: InputType;
		isNew: boolean;
	}) => {
		if (
			checklistType === INPUT_TYPE.FILE_UPLOAD &&
			currentValue === previousValue &&
			previousValue !== undefined &&
			!isNew
		)
			throw new Error(
				t('you_must_re_upload_a_new_file_or_document_to_save_it')
			);
	};

	const checkIfUserUploadedFile = ({
		currentValue,
		previousValue,
		checklistType,
		isNew
	}: {
		currentValue: unknown;
		previousValue: unknown;
		checklistType?: InputType;
		isNew: boolean;
	}) => {
		if (
			checklistType === INPUT_TYPE.FILE_UPLOAD &&
			!currentValue &&
			!previousValue &&
			isNew
		)
			throw new Error(
				t('you_must_upload_a_new_file_or_document_to_save_it')
			);
	};

	return {
		data,
		preOfferChecklist,
		error: error || errorOfferChecklist,
		loading,
		saveCheckListValueError,
		setApplicationId,
		setStageId,
		getChecklistCategories,
		refreshCheckListValue,
		saveChecklistValue,
		acceptRejectChecklist
	};
};
