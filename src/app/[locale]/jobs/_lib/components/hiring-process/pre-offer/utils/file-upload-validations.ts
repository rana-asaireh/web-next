import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {IFileResponseWithInfo} from '@bloovo/web-core/models';
import {IKbValidationRule, InputType} from '@bloovo/web-core/ui';
import {isRequiredField} from '@bloovo/web-core/utils';

export const checkIfFileUploadAndGetUploadedFileId = ({
	inputType,
	checkListLatestValue
}: {
	inputType?: InputType;
	checkListLatestValue: unknown;
}): {
	checkListValue: unknown;
	checkListFileName?: string;
} => {
	let checkListFileName;
	if (inputType === INPUT_TYPE.FILE_UPLOAD) {
		const checkListApiValue =
			checkListLatestValue as IFileResponseWithInfo[];
		checkListLatestValue = checkListApiValue?.[0]?._id;
		checkListFileName = checkListApiValue?.[0]?.fileDetails?.name;
	}

	return {checkListValue: checkListLatestValue, checkListFileName};
};
export const getCheckListValidations = ({
	validations,
	inputType
}: {
	validations?: IKbValidationRule[];
	inputType?: InputType;
}): IKbValidationRule[] | undefined => {
	// To Match business requirement to show Required on any input except file upload

	const isRequired = isRequiredField({validations});
	const isFileUpload = inputType === INPUT_TYPE.FILE_UPLOAD;

	if (isRequired && isFileUpload) {
		return validations?.filter((rule) => rule.rule !== 'required');
	}
	if (!isRequired && !isFileUpload) {
		const deepCopyValidations = [...(validations || [])];

		deepCopyValidations?.push({rule: 'required'});

		return deepCopyValidations;
	}

	return validations;
};
