import {useEffect, useState, useMemo, useCallback} from 'react';
import {useTranslations, useLocale} from 'next-intl';
import {useWatch, ArrayPath} from 'react-hook-form';
import {IDynamicFormArrayReturn} from '@core-adapter/_lib/model/kb-dynamic-form-array.interface';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {getOrgUnitFormSchema} from '@settings/_lib/utils/org-structure/org-structure-schema';
import {
	IOrgUnitFormData,
	IUseOrgUnitFormProps,
	IOrgUnitResponse,
	IOrgLevel,
	IUseOrgUnitFormReturn
} from '@settings/_lib/models/org-structure/org-structure.interface';
import {useKbDynamicFormArray} from '@core-adapter/_lib/hooks/use-kb-dynamic-form-array';
import {prepareFormData} from '@bloovo/web-core/utils';
import {LookupsType} from '@settings/_lib/models/lookups.type';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {ORG_STRUCTURE_UNIT_API_LINKS} from '@settings/_lib/constants/api';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {DEFAULT_ORG_UNIT_FORM_VALUES} from '@settings/_lib/constants/org-structure.constant';
import {
	orgUnitSchemas,
	mapOrgUnitInitialValuesToFormData,
	mapOrgUnitFormDataToPayload,
	getFieldId
} from '@settings/_lib/utils/org-structure/org-structure';

export const useOrgUnitForm = ({
	initialValues,
	orgId,
	levels,
	onSubmit
}: IUseOrgUnitFormProps): IUseOrgUnitFormReturn => {
	const t = useTranslations('org_structure_settings');
	const locale = useLocale() as LANGUAGES_ABBREVIATION;
	const {settings} = useWebsiteSettings();
	const [showParent, setShowParent] = useState(true);

	const initialLevelId =
		initialValues?.level_id || getFieldId({field: initialValues?.level as IOrgLevel | string | undefined});
	const [selectedLevelId, setSelectedLevelId] = useState<string | null>(initialLevelId || null);

	const inputSchema = useMemo(
		() =>
			getOrgUnitFormSchema({
				t,
				orgId,
				showParent,
				selectedLevelId: selectedLevelId || '',
				websiteSettings: settings
			}),
		[orgId, levels, showParent, selectedLevelId, settings]
	);

	const form = useZodForm<IOrgUnitFormData>({
		inputSchema,
		defaultValues: DEFAULT_ORG_UNIT_FORM_VALUES
	});

	const watchedLevelId = useWatch({control: form.control, name: 'level_id'});

	useEffect(() => {
		setSelectedLevelId(watchedLevelId as string);
	}, [watchedLevelId]);

	const {data: parentsData} = useKbFetch<IOrgUnitResponse>({
		url: `${ORG_STRUCTURE_UNIT_API_LINKS.GET_UNIT_PARENTS(selectedLevelId ?? '')}?limit=4000`,
		shouldHitApi: !!selectedLevelId
	});

	const processedSchemas = useMemo(() => orgUnitSchemas({schemas: inputSchema}), [inputSchema]);

	useEffect(() => {
		if (selectedLevelId) {
			setShowParent(!!parentsData?.units?.length);
		} else {
			setShowParent(false);
		}
	}, [parentsData, selectedLevelId]);

	useEffect(() => {
		if (!initialValues || !initialValues._id) {
			form.reset(DEFAULT_ORG_UNIT_FORM_VALUES);

			return;
		}

		const formData = mapOrgUnitInitialValuesToFormData({initialValues});
		prepareFormData(formData as unknown as Record<string, unknown>, locale, '' as LookupsType);
		form.reset(formData);
	}, [initialValues, locale]);

	const handleFormSubmit = useCallback(
		(values: IOrgUnitFormData) => {
			const payload = mapOrgUnitFormDataToPayload({values});
			onSubmit(payload);
		},
		[onSubmit]
	);

	const approversDynamicArray = useKbDynamicFormArray({
		control: form.control,
		name: 'approvers_levels',
		counterName: 'approvers_counter',
		appendValue: {admins: []},
		setValue: form.setValue
	});

	const jobVacancyDynamicArray = useKbDynamicFormArray({
		control: form.control,
		name: 'job_vacancy_approvers_levels',
		counterName: 'job_vacancy_approvers_counter',
		appendValue: {admins: []},
		setValue: form.setValue
	});

	const offerRequisitionDynamicArray = useKbDynamicFormArray({
		control: form.control,
		name: 'offer_requisition_approvers_levels',
		counterName: 'offer_requisition_approvers_counter',
		appendValue: {admins: []},
		setValue: form.setValue
	});

	const getDynamicArrayForField = useCallback(
		({fieldName}: {fieldName: string}) => {
			const dynamicArrayMap: Record<
				string,
				{
					array: IDynamicFormArrayReturn<IOrgUnitFormData, ArrayPath<IOrgUnitFormData>>;
					namePrefix: string;
				} | null
			> = {
				approvers: {array: approversDynamicArray, namePrefix: 'approvers_levels'},
				job_vacancy_approvers: {array: jobVacancyDynamicArray, namePrefix: 'job_vacancy_approvers_levels'},
				offer_requisition_approvers: {
					array: offerRequisitionDynamicArray,
					namePrefix: 'offer_requisition_approvers_levels'
				}
			};
			const config = dynamicArrayMap[fieldName];

			return config ? {...config.array, namePrefix: config.namePrefix} : null;
		},
		[approversDynamicArray, jobVacancyDynamicArray, offerRequisitionDynamicArray]
	);

	return {
		form,
		orgId,
		processedSchemas,
		getDynamicArrayForField,
		handleSubmit: form.handleSubmit(handleFormSubmit),
		t
	};
};
