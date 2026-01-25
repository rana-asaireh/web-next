import {useState, useEffect} from 'react';
import {useTranslations} from 'next-intl';
import {useFieldArray, useWatch} from 'react-hook-form';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {IKbTab} from '@bloovo/web-core/ui';
import {
	getOrgStructureNameEnSchema,
	getOrgStructureNameArSchema,
	getOrgStructureLogoSchema,
	getOrgStructureCounterSchema
} from '@settings/_lib/utils/org-structure/org-structure-schema';
import {showSuccessToast, kbFetch} from '@bloovo/web-core/utils';
import {useParams, useRouter} from 'next/navigation';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {ORG_STRUCTURE_SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {useLanguages} from '@settings/_lib/hooks/use-languages';
import {ORG_STRUCTURE_API_LINKS} from '@settings/_lib/constants/api';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {
	IOrgStructureFormData,
	IOrgStructurePayload,
	IUseOrgStructureSubmission
} from '@settings/_lib/models/org-structure/org-structure.interface';
import {useError, useRouteHistory} from '@bloovo/web-core/hooks';
import useOrgStructureDetails from './org-structure/use-org-structure-details';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';

export const useOrgStructureSubmission = (): IUseOrgStructureSubmission => {
	const t = useTranslations('org_structure_settings');
	const router = useRouter();
	const params = useParams();
	const orgId = params?.orgId as string | undefined;
	const {languages, defaultLanguage} = useLanguages();
	const {error, setErrors, resetErrors} = useError();
	const {redirectToPreviousRoute} = useRouteHistory({router});
	const [activeTab, setActiveTab] = useState<string>('EN');
	const [activeStep, setActiveStep] = useState<string | number>(0);
	const [isLoading, setIsLoading] = useState(false);

	const defaultLangAbbr = defaultLanguage?.abbreviation;
	const nameEnSchema = getOrgStructureNameEnSchema({t});
	const nameArSchema = getOrgStructureNameArSchema({t});
	const logoSchema = getOrgStructureLogoSchema({t, name: 'logos.EN'});
	const logoArSchema = getOrgStructureLogoSchema({t, name: 'logos.AR'});
	const counterSchema = getOrgStructureCounterSchema({t});

	const {organization, isLoading: isOrgLoading} = useOrgStructureDetails({id: orgId || ''});
	const {settings} = useWebsiteSettings();

	const hydrateFormForEditMode = (): void => {
		if (!orgId || !organization?._id) return;

		const englishName = organization?.translations?.EN?.name ?? organization?.name ?? '';
		const arabicName = organization?.translations?.AR?.name ?? '';

		const orgLevels = organization?.levels?.length ? organization.levels : [{name: ''}];

		const logoTranslations: {[key: string]: string | undefined} = {};
		languages.forEach((lang) => {
			logoTranslations[lang.abbreviation] =
				organization?.logo?.translations?.[lang.abbreviation] ||
				organization?.logo?.logo ||
				settings?.logo?.logo;
		});

		methods.reset({
			logos: logoTranslations,
			name: englishName,
			name_ar: arabicName,
			orgLevelsCounter: orgLevels.length,
			levels: orgLevels.map((level) => ({
				name_en: level?.name || '',
				name_ar: level?.name || ''
			}))
		});
	};

	useEffect(() => {
		if (orgId && !isOrgLoading) {
			hydrateFormForEditMode();
		}
	}, [orgId, organization?._id]);

	const methods = useZodForm<IOrgStructureFormData>({
		inputSchema: [logoSchema, logoArSchema, nameEnSchema, nameArSchema, counterSchema],
		defaultValues: {
			logos: languages.reduce(
				(item, lang) => {
					item[lang.abbreviation] = settings?.logo?.logo || '';

					return item;
				},
				{} as {[key: string]: string}
			),
			name: '',
			name_ar: '',
			orgLevelsCounter: 0,
			levels: []
		}
	});

	const {control, setValue} = methods;

	const {fields, append, remove} = useFieldArray({
		control,
		name: 'levels'
	});

	const levelsCount = useWatch({
		control,
		name: 'orgLevelsCounter'
	});

	const levels = useWatch({
		control,
		name: 'levels'
	});

	const synchronizeLevels = ({targetCount}: {targetCount: number}) => {
		const currentLength = fields.length;
		const diff = targetCount - currentLength;

		if (diff > 0) {
			append({name_en: '', name_ar: ''});
		} else if (diff < 0) {
			remove(currentLength - 1);
		}
	};

	useEffect(() => {
		synchronizeLevels({targetCount: levelsCount || 0});
	}, [levelsCount, fields.length, append, remove]);

	const handleLevelsCountChange = ({type}: {type: 'increment' | 'decrement'}) => {
		const current = levelsCount || 0;
		const next = type === 'increment' ? current + 1 : current - 1;
		setValue('orgLevelsCounter', next);
	};

	const generateOrgStructurePayload = ({data}: {data: IOrgStructureFormData}): IOrgStructurePayload => {
		const rootName = defaultLangAbbr === 'AR' ? data.name_ar : data.name;

		const translations: {[key: string]: string} = {};
		languages.forEach((lang) => {
			translations[lang.abbreviation] = data.logos?.[lang.abbreviation] || settings?.logo?.logo || '';
		});

		// Base logo is the one from the default language, or the first available one
		const baseLogo =
			(defaultLangAbbr ? data.logos?.[defaultLangAbbr] : undefined) ||
			Object.values(data.logos || {})[0] ||
			settings?.logo?.logo ||
			'';

		return {
			name: rootName,
			orgLevelsCounter: data.orgLevelsCounter,
			levels: data.levels.map((level, index) => ({
				id: !!orgId ? organization?.levels?.[index]?._id : undefined,
				name: defaultLangAbbr === 'AR' ? level.name_ar : level.name_en,
				order: index + 1
			})),
			logo: {
				logo: baseLogo,
				translations
			},
			main: false,
			translations: {
				AR: {name: data.name_ar},
				EN: {name: data.name}
			}
		};
	};

	const orgStructureActions = ({payload}: {payload: IOrgStructurePayload}) => {
		return {
			create: async () => {
				await kbFetch(ORG_STRUCTURE_API_LINKS.CREATE_ORG_STRUCTURE, {
					method: 'POST',
					payload
				});
			},
			update: async () => {
				if (!orgId) return;

				await kbFetch(ORG_STRUCTURE_API_LINKS.UPDATE_ORG_STRUCTURE(orgId), {
					method: 'PUT',
					payload
				});
			}
		};
	};

	const getSuccessMessage = ({actionType}: {actionType: 'create' | 'update'}): string => {
		switch (actionType) {
			case 'create':
				return t('new_org_structure_form_added_successfully');
			case 'update':
				return t('org_structure_updated_successfully');
		}
	};

	const getKeysToRevalidate = ({actionType}: {actionType: 'create' | 'update'}): string[] => {
		switch (actionType) {
			case 'create':
				return [ORG_STRUCTURE_API_LINKS.GET_ORG_STRUCTURE];
			case 'update':
				return [
					ORG_STRUCTURE_API_LINKS.GET_ORG_STRUCTURE,
					ORG_STRUCTURE_API_LINKS.GET_ORG_STRUCTURE_BY_ID(orgId as string)
				];
		}
	};

	const handleSubmitAction = async ({
		data,
		actionType
	}: {
		data: IOrgStructureFormData;
		actionType: 'create' | 'update';
	}): Promise<void> => {
		setIsLoading(true);
		resetErrors();

		try {
			const payload = generateOrgStructurePayload({data});
			const actions = orgStructureActions({payload});

			await actions[actionType]();

			showSuccessToast({
				message: getSuccessMessage({actionType})
			});

			await revalidateByBaseApiKeys({
				keysToRevalidate: getKeysToRevalidate({actionType}),
				revalidate: true
			});

			redirectToPreviousRoute({
				defaultRoute: getRouteWithLocale({
					route: ORG_STRUCTURE_SETTINGS_ROUTES.ORG_STRUCTURE
				})
			});
		} catch (err) {
			setErrors(err as Error);
		} finally {
			setIsLoading(false);
		}
	};

	const onSubmit = async (data: IOrgStructureFormData): Promise<void> => {
		await handleSubmitAction({
			data,
			actionType: !!orgId ? 'update' : 'create'
		});
	};

	const getLanguageTabs = (): IKbTab[] => {
		return languages.map((lang) => ({
			label: lang.native_name,
			value: lang.abbreviation
		}));
	};

	return {
		t,
		methods,
		levelsCount,
		activeTab,
		levels,
		fields,
		activeStep,
		isLoading,
		error,
		languages: getLanguageTabs(),
		nameEnSchema,
		nameArSchema,
		logoSchema,
		logoArSchema,
		defaultLangAbbr,
		orgId,
		setActiveTab,
		setActiveStep,
		handleLevelsCountChange,
		onSubmit
	};
};
