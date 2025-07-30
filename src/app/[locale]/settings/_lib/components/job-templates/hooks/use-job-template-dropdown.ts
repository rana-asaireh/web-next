import {JOB_TEMPLATES_LINKS} from '@settings/_lib/constants/api';
import {useEffect, useState} from 'react';
import {FieldValues, useFormContext} from 'react-hook-form';
import {useLocale} from 'next-intl';
import {UserType} from '@users/_lib/models/user.type';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {
	deepMergeObjects,
	kbFetch,
	prepareFormData
} from '@bloovo/web-core/utils';
import {LOOKUP_TYPES} from '@bloovo/web-core/inputs';

const useJobTemplateDropdown = (): {
	getDataByTemplateId: ({inputName}: {inputName: string}) => Promise<void>;
} => {
	const locale = useLocale().toUpperCase() as LANGUAGES_ABBREVIATION;
	const {watch, reset, getValues} = useFormContext();
	const [templateData, setTemplateData] = useState<Partial<FieldValues>>({});
	const jobPostData = getValues();

	const getDataByTemplateId = async ({inputName}: {inputName: string}) => {
		const templateId = watch(inputName);
		if (!templateId) return;
		const response = await kbFetch(
			JOB_TEMPLATES_LINKS.GET_JOB_TEMPLATE_DATA(templateId)
		);
		if (response) {
			setTemplateData({...response, jobTemplate: templateId});
		}
	};

	useEffect(() => {
		if (templateData) {
			const cloneDataToView = deepMergeObjects(
				{...jobPostData},
				templateData
			);
			prepareFormData(
				cloneDataToView,
				locale,
				LOOKUP_TYPES.ADMIN as UserType
			);
			reset(cloneDataToView, {
				keepDirty: true
			});
		}
	}, [templateData]);

	return {
		getDataByTemplateId
	};
};

export default useJobTemplateDropdown;
