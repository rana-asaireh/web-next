import {useEffect, useState, useMemo, useCallback, useRef} from 'react';
import {useTranslations, useLocale} from 'next-intl';
import {useWatch} from 'react-hook-form';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {getOrgUnitFormSchema} from '@settings/_lib/utils/org-structure/org-structure-schema';
import {
	IOrgUnitFormData,
	IUseOrgUnitFormProps,
	IOrgUnitResponse,
	IUseOrgUnitFormReturn
} from '@settings/_lib/models/org-structure/org-structure.interface';
import {prepareFormData} from '@bloovo/web-core/utils';
import {LookupsType} from '@settings/_lib/models/lookups.type';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {ORG_STRUCTURE_API_LINKS} from '@settings/_lib/constants/api';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {DEFAULT_ORG_UNIT_FORM_VALUES} from '@settings/_lib/constants/org-structure.constant';
import {
	mapOrgUnitInitialValuesToFormData,
	mapOrgUnitFormDataToPayload
} from '@settings/_lib/utils/org-structure/org-structure';

export const useOrgUnitForm = ({
	initialValues,
	orgId,
	levels,
	onSubmit,
	opened
}: IUseOrgUnitFormProps): IUseOrgUnitFormReturn => {
	const t = useTranslations('org_structure_settings');
	const locale = useLocale() as LANGUAGES_ABBREVIATION;
	const {settings} = useWebsiteSettings();
	const [showParent, setShowParent] = useState(true);

	const initialLevelId = initialValues?.level;
	const [selectedLevelId, setSelectedLevelId] = useState<string | null>(initialLevelId || null);

	const inputSchema = useMemo(
		() =>
			getOrgUnitFormSchema({
				t,
				orgId,
				showParent,
				selectedLevelId: selectedLevelId ?? '',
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
		url: `${ORG_STRUCTURE_API_LINKS.GET_UNIT_PARENTS(selectedLevelId ?? '')}?limit=4000`,
		shouldHitApi: !!selectedLevelId
	});

	const schemas = inputSchema;

	const prevInitialValuesIdRef = useRef<string | undefined>(initialValues?._id);

	useEffect(() => {
		if (selectedLevelId) {
			setShowParent(!!parentsData?.units?.length);
		} else {
			setShowParent(false);
		}
	}, [parentsData, selectedLevelId]);

	useEffect(() => {
		const currentId = initialValues?._id;
		const prevId = prevInitialValuesIdRef.current;

		if (currentId === prevId) {
			if (!opened && !currentId) {
				form.reset();
			}

			return;
		}

		prevInitialValuesIdRef.current = currentId;

		if (!currentId) {
			form.reset();

			return;
		}

		const formData = mapOrgUnitInitialValuesToFormData({initialValues: initialValues!});
		prepareFormData(formData as unknown as Record<string, unknown>, locale, '' as LookupsType);
		form.reset(formData);
	}, [initialValues, locale, opened]);

	const handleFormSubmit = useCallback(
		async (values: IOrgUnitFormData) => {
			const payload = mapOrgUnitFormDataToPayload({values});
			await onSubmit(payload);
		},
		[onSubmit]
	);

	return {
		form,
		orgId,
		schemas,
		websiteSettings: settings,
		handleSubmit: form.handleSubmit(handleFormSubmit),
		t
	};
};
