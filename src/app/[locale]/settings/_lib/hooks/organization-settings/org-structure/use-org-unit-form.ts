import {useEffect, useState, useMemo, useCallback} from 'react';
import {useTranslations, useLocale} from 'next-intl';
import {useWatch} from 'react-hook-form';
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

	const getApproverFieldConfig = useCallback(({fieldName}: {fieldName: string}) => {
		const configMap: Record<string, {name: string; counterName: string; useOrgIdInApi: boolean} | null> = {
			approvers: {name: 'approvers_levels', counterName: 'approvers_counter', useOrgIdInApi: false},
			job_vacancy_approvers: {
				name: 'job_vacancy_approvers_levels',
				counterName: 'job_vacancy_approvers_counter',
				useOrgIdInApi: false
			},
			offer_requisition_approvers: {
				name: 'offer_requisition_approvers_levels',
				counterName: 'offer_requisition_approvers_counter',
				useOrgIdInApi: false
			}
		};

		return configMap[fieldName] || null;
	}, []);

	return {
		form,
		orgId,
		processedSchemas,
		getApproverFieldConfig,
		handleSubmit: form.handleSubmit(handleFormSubmit),
		t
	};
};
