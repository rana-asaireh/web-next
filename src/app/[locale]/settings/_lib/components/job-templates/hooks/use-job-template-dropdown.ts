import {JOB_TEMPLATES_LINKS} from '@settings/_lib/constants/api';
import {useEffect, useState} from 'react';
import {jbFetch} from '@/core/utils/http/jb-fetch';
import {FieldValues, useFormContext} from 'react-hook-form';
import {prepareFormData} from '@/core/utils/other/form';
import {useLocale} from 'next-intl';
import {LANGUAGES} from '@/core/models/core.type';
import {LOOKUP_TYPES} from '@/core/ui/components/jb-inputs/jb-lookup/constants/constants';
import {deepMergeObjects} from '@/core/utils/general';
import {UserType} from '@users/_lib/models/user.type';

const useJobTemplateDropdown = (): {
	getDataByTemplateId: ({inputName}: {inputName: string}) => Promise<void>;
} => {
	const locale = useLocale().toUpperCase() as LANGUAGES;
	const {watch, reset, getValues} = useFormContext();
	const [templateData, setTemplateData] = useState<Partial<FieldValues>>({});
	const jobPostData = getValues();

	const getDataByTemplateId = async ({inputName}: {inputName: string}) => {
		const templateId = watch(inputName);
		if (!templateId) return;
		const response = await jbFetch(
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
				LOOKUP_TYPES.JOB_POST as UserType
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
