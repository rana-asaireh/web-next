import {IChecklist} from '@jobs/_lib/models/stages.interface';
import {
	FILE_UPLOAD_CATEGORY,
	FILE_UPLOAD_PREVIEW_ACTIONS,
	INPUT_PREFIX,
	INPUT_TYPE
} from '@core/constants/inputs.constant';
import {
	InputSchema,
	InputType
} from '@core/ui/components/models/input-base.type';
import {LANGUAGES as LANGUAGESTYPE} from '@core/models/core.type';
import {ITranslatedEntity} from '@core/ui/components/models/translation.interface';
import {IJbSelect} from '@core/ui/components/jb-inputs/jb-select/models/jb-select.interface';
import {IJbOption} from '@core/ui/components/models/input-base.interface';
import {PRE_OFFER_STATUS} from '@jobs/_lib/constants/constants';
import {formatDate} from '@core/utils/time';
import {getPreOfferCheckListItemTitleBasedOnCheckListParamsType} from '@jobs/_lib/components/hiring-process/models/pre-offer-reject-modal.type';
import {ITranslateFunction} from '@core/models/translation.interface';
import {checkIfFileUploadAndGetUploadedFileId} from '@jobs/_lib/components/hiring-process/pre-offer/utils/file-upload-validations';
import {
	getLookupMultiSelectValuesLabel,
	getMultipleCheckListValuesLabel,
	getSingleCheckListValueLabel
} from '@jobs/_lib/components/hiring-process/pre-offer/utils/checklist-value-label-helper';

export const findTargetedCheckList = ({
	checklistData,
	targetedCheckListName,
	category
}: {
	checklistData?: IChecklist[];
	targetedCheckListName: string;
	category: string;
}): IChecklist | undefined => {
	return checklistData?.find(
		(checklist) =>
			checklist.name === targetedCheckListName &&
			checklist.category === category
	);
};

function getChecklistSelectOptionsInfo({
	checkListLatestValue
}: {
	checkListLatestValue: ITranslatedEntity[];
}) {
	return checkListLatestValue?.map(({_id, name}): IJbOption => {
		return {
			value: _id,
			id: _id,
			label: name
		};
	});
}

export const generateFormMethodPayload = ({
	targetedCheckList,
	inputType
}: {
	targetedCheckList?: IChecklist;
	inputType?: InputType;
}): {[key: string]: unknown} | undefined => {
	const targetedChecklistAction = targetedCheckList?.actions;
	let checkListLatestValue =
		targetedChecklistAction?.[targetedChecklistAction?.length - 1].value;
	const {checkListValue, checkListFileName} =
		checkIfFileUploadAndGetUploadedFileId({
			inputType,
			checkListLatestValue
		});
	checkListLatestValue = checkListValue;
	let checklistSelectOptionsInfo;
	// If multiselect we should pass array of ids if not we should take the first item of the array.
	const inputDefinition = targetedCheckList?.inputDefinition;
	if (
		inputDefinition?.inputType &&
		CHECKLIST_INPUTS_TO_CONVERT_TO_ARRAY.includes(
			inputDefinition?.inputType
		)
	) {
		checklistSelectOptionsInfo = getChecklistSelectOptionsInfo({
			checkListLatestValue: checkListLatestValue as ITranslatedEntity[]
		});
		if (targetedCheckList?.inputDefinition?.config?.multiselect) {
			checkListLatestValue = (
				checkListLatestValue as ITranslatedEntity[]
			).map((checklistValue) => checklistValue._id || checklistValue);
		} else {
			checkListLatestValue =
				(checkListLatestValue as ITranslatedEntity[])?.[0]?._id ||
				(checkListLatestValue as string[])?.[0];
		}
	}
	if (targetedCheckList) {
		return {
			[targetedCheckList.name]: checkListLatestValue,
			...(checklistSelectOptionsInfo && {
				[`${targetedCheckList.name}${INPUT_PREFIX.LOOKUP_INFO}`]:
					checklistSelectOptionsInfo
			}),
			...(checkListFileName && {
				[`${targetedCheckList.name}${INPUT_PREFIX.FILE_NAME}`]:
					checkListFileName
			})
		};
	}

	return undefined;
};

const handleSingleMultipleMessage = ({
	value,
	t,
	inputSchema
}: {
	value: string | string[] | undefined;
	t: ITranslateFunction;
	inputSchema: InputSchema;
}): string => {
	return Array.isArray(value) && value?.length
		? t('reject_multiple_field_value_in_field_name', {
			value: value.join(''),
			fieldName: inputSchema.name
		})
		: t('reject_field_value_in_field_name', {
			value: value as string,
			fieldName: inputSchema.name
		});
};

export const getPreOfferCheckListItemTitleBasedOnCheckListType: {
	[x: string]: ({
		inputSchema,
		value,
		locale,
		t
	}: getPreOfferCheckListItemTitleBasedOnCheckListParamsType) => string;
} = {
	[INPUT_TYPE.FILE_UPLOAD]: ({
		inputSchema,
		t
	}: getPreOfferCheckListItemTitleBasedOnCheckListParamsType) =>
		t('reject_this_document', {fieldName: inputSchema.name}),
	[INPUT_TYPE.DATE_PICKER]: ({
		inputSchema,
		value,
		locale,
		t
	}: getPreOfferCheckListItemTitleBasedOnCheckListParamsType) =>
		t('reject_the_date_in_field_name', {
			date: formatDate({dateString: value as string, locale}),
			fieldName: inputSchema.name
		}),
	[INPUT_TYPE.TEXT]: ({
		inputSchema,
		value,
		t
	}: getPreOfferCheckListItemTitleBasedOnCheckListParamsType) =>
		t('reject_field_value_in_field_name', {
			value: value as string,
			fieldName: inputSchema.name
		}),
	[INPUT_TYPE.TEXT_AREA]: ({
		inputSchema,
		value,
		t
	}: getPreOfferCheckListItemTitleBasedOnCheckListParamsType) =>
		t('reject_field_value_in_field_name', {
			value: value as string,
			fieldName: inputSchema.name
		}),
	[INPUT_TYPE.LOOKUP]: ({
		inputSchema,
		value,
		t
	}: getPreOfferCheckListItemTitleBasedOnCheckListParamsType) =>
		handleSingleMultipleMessage({value, t, inputSchema}),
	[INPUT_TYPE.SELECT]: ({
		inputSchema,
		value,
		t
	}: getPreOfferCheckListItemTitleBasedOnCheckListParamsType) =>
		handleSingleMultipleMessage({value, t, inputSchema}),
	[INPUT_TYPE.RADIO]: ({
		inputSchema,
		value,
		t
	}: getPreOfferCheckListItemTitleBasedOnCheckListParamsType) =>
		t('reject_field_value_in_field_name', {
			value: value as string,
			fieldName: inputSchema.name
		}),
	[INPUT_TYPE.CHECKBOX]: ({
		inputSchema,
		value,
		t
	}: getPreOfferCheckListItemTitleBasedOnCheckListParamsType) =>
		handleSingleMultipleMessage({value, t, inputSchema})
};

function addQuotationToText({t, val}: {t: ITranslateFunction; val?: string}) {
	return ` ${t('quotation_text', {text: val || ''})} `;
}

export const formatMultiple = ({
	value,
	t
}: {
	value: string[];
	t: ITranslateFunction;
}): string[] => {
	// Format multiple values item to look like this example:
	// Reject ‘Hybrid’, and ‘Remote’ in ‘Preferred Job Types’ field?
	if (value.length === 1) {
		return [addQuotationToText({t, val: value?.[0]})];
	}

	const lastString = t('and_text', {text: value[value.length - 1]});
	const restItems = value.slice(0, value.length - 1);
	const itemsString = restItems.map((val, index) =>
		index === restItems.length - 1
			? addQuotationToText({t, val})
			: `${t('comma_text', {text: val})} `
	);

	return [...itemsString, lastString];
};

export const CHECKLIST_INPUTS_TO_CONVERT_TO_ARRAY = [
	INPUT_TYPE.SELECT,
	INPUT_TYPE.LOOKUP
];
export const checkIfMultiSelect = ({
	inputSchema,
	inputType
}: {
	inputSchema: InputSchema;
	inputType?: InputType;
}): boolean =>
	!!(inputType && CHECKLIST_INPUTS_TO_CONVERT_TO_ARRAY.includes(inputType)
		? (inputSchema as IJbSelect)?.multiselect
		: undefined);

export const convertLookupAndDropDownListValueToArray = ({
	checklistType,
	isMultiSelect,
	value
}: {
	checklistType?: InputType;
	isMultiSelect?: boolean;
	value: unknown;
}): unknown | unknown[] => {
	if (
		checklistType &&
		CHECKLIST_INPUTS_TO_CONVERT_TO_ARRAY.includes(checklistType) &&
		!isMultiSelect
	) {
		return [value];
	}

	return value;
};

export const getRejectModalFieldValue = ({
	checkListSchema,
	checkListValue,
	locale
}: {
	checkListSchema: InputSchema;
	checkListValue: string | string[] | undefined;
	locale: LANGUAGESTYPE;
}): string | string[] | undefined => {
	if (checkListSchema.inputType === INPUT_TYPE.LOOKUP) {
		const isLookupMultiSelect = (checkListSchema as IJbSelect)?.multiselect;
		const lookupValues = checkListValue as unknown as ITranslatedEntity[];

		if (isLookupMultiSelect) {
			return getLookupMultiSelectValuesLabel({lookupValues, locale});
		} else {
			const checkListSingleSelectValue = lookupValues?.[0];

			return (
				checkListSingleSelectValue?.translations?.[locale]?.Employer ||
				checkListSingleSelectValue?.name
			);
		}
	}
	if ('options' in checkListSchema) {
		const isSingleCheckListValue = typeof checkListValue === 'string';
		if (isSingleCheckListValue) {
			return getSingleCheckListValueLabel({
				checkListSchema,
				checkListValue
			});
		}

		return getMultipleCheckListValuesLabel({
			checkListValue,
			checkListSchema
		});
	}

	return checkListValue;
};

export const getRejectionParamValue = ({
	checkListValue,
	t
}: {
	checkListValue: string | string[] | undefined;
	t: ITranslateFunction;
}): string | string[] | undefined =>
	Array.isArray(checkListValue)
		? formatMultiple({
			value: checkListValue,
			t
		})
		: checkListValue;

export const getPreOfferRejectBody = ({
	checkListSchema,
	params
}: {
	checkListSchema: InputSchema;
	params: getPreOfferCheckListItemTitleBasedOnCheckListParamsType;
}): string | boolean => {
	return (
		!!checkListSchema?.inputType &&
		getPreOfferCheckListItemTitleBasedOnCheckListType?.[
			checkListSchema?.inputType
		]?.(params)
	);
};

//TODO:: Make it general for hiring process
export const getStatus = ({
	status
}: {
	status?: keyof typeof PRE_OFFER_STATUS;
}): {
	isAccepted: boolean;
	isRejected: boolean;
	isWaiting: boolean;
	isPending: boolean;
	isPendingOrWaiting: boolean;
	isAcceptedOrRejected: boolean;
	isWaitingOrAccepted: boolean;
} => {
	const isAccepted = status === PRE_OFFER_STATUS.ACCEPTED;
	const isRejected = status === PRE_OFFER_STATUS.REJECTED;
	const isWaiting = status === PRE_OFFER_STATUS.WAITING;
	const isPending = status === PRE_OFFER_STATUS.PENDING;
	const isAcceptedOrRejected = isAccepted || isRejected;
	const isPendingOrWaiting = isPending || isWaiting;
	const isWaitingOrAccepted = isWaiting || isAccepted;

	return {
		isAccepted,
		isRejected,
		isWaiting,
		isPending,
		isPendingOrWaiting,
		isAcceptedOrRejected,
		isWaitingOrAccepted
	};
};

export const getFileUploadProperties = ({
	checklist
}: {
	checklist: IChecklist;
}): false | {[key: string]: unknown} => {
	return (
		checklist.inputDefinition.inputType === INPUT_TYPE.FILE_UPLOAD && {
			fileUploadCategory: FILE_UPLOAD_CATEGORY.GENERAL,
			label: checklist.name,
			fileUploadPreviewActions: [
				FILE_UPLOAD_PREVIEW_ACTIONS.RE_UPLOAD,
				FILE_UPLOAD_PREVIEW_ACTIONS.VIEW_FILE,
				FILE_UPLOAD_PREVIEW_ACTIONS.DOWNLOAD
			]
		}
	);
};

export const translateInChargeApproveUsersList = ({
	t,
	userList
}: {
	t: ITranslateFunction;
	userList: string[];
}): string[] => {
	return userList?.map((user) => t(user.toLocaleLowerCase()));
};

export const getLevel1InchargeTranslationKey = ({
	level2Length
}: {
	level2Length?: number;
}): string => {
	return level2Length
		? 'the_first_incharges_prefix_incharge'
		: 'the_incharges_prefix_incharge';
};

export const getOnlyOneInChargeWithoutApprover = ({
	checklist
}: {
	checklist: IChecklist;
}): boolean => {
	return !!(
		checklist?.firstLevelIncharge?.length &&
		!checklist?.secondLevelIncharge?.length &&
		!checklist?.approvers?.length
	);
};
