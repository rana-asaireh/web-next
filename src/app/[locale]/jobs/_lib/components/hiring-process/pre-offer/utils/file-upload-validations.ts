import {InputType} from '@core/ui/components/models/input-base.type';
import {INPUT_TYPE} from '@core/constants/inputs.constant';
import {IFileResponseWithInfo} from '@core/models/api-response.interface';
import {IJbValidationRule} from '@core/ui/components/models/validations.type';
import {isRequiredField} from '@core/utils/validations/schema-validations/form-schema.validation';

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
	validations?: IJbValidationRule[];
	inputType?: InputType;
}): IJbValidationRule[] | undefined => {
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
