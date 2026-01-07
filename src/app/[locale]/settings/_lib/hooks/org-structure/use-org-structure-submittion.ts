import {useState, useEffect} from 'react';
import {useTranslations} from 'next-intl';
import {useFieldArray, useWatch} from 'react-hook-form';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {
	getOrgStructureNameEnSchema,
	getOrgStructureNameArSchema,
	getOrgStructureLogoSchema,
	getOrgStructureCounterSchema
} from '@settings/_lib/utils/org-structure-schema';
import {showSuccessToast, kbFetch} from '@bloovo/web-core/utils';
import {useRouter} from 'next/navigation';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {ORG_STRUCTURE_SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {useLanguages} from '@settings/_lib/hooks/use-languages';
import {LANGUAGES_TABS} from '@settings/_lib/constants/constants';
import {ORG_STRUCTURE_API_LINKS} from '@settings/_lib/constants/api';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {
	IOrgStructureFormData,
	IOrgStructurePayload,
	IUseOrgStructureSubmittion
} from '@settings/_lib/models/org-structure/org-structure.interface';
import {useError, useRouteHistory} from '@bloovo/web-core/hooks';

export const useOrgStructureSubmittion = (): IUseOrgStructureSubmittion => {
	const t = useTranslations('org_structure_settings');
	const router = useRouter();
	const {defaultLanguage} = useLanguages();
	const {error, setErrors, resetErrors} = useError();
	const {redirectToPreviousRoute} = useRouteHistory({router});
	const [activeTab, setActiveTab] = useState<string>('en');
	const [activeStep, setActiveStep] = useState<string | number>(0);
	const [isLoading, setIsLoading] = useState(false);

	const defaultLangAbbr = defaultLanguage?.abbreviation;
	const nameEnSchema = getOrgStructureNameEnSchema({t});
	const nameArSchema = getOrgStructureNameArSchema({t});
	const logoSchema = getOrgStructureLogoSchema({t});
	const counterSchema = getOrgStructureCounterSchema({t});

	const methods = useZodForm<IOrgStructureFormData>({
		inputSchema: [logoSchema, nameEnSchema, nameArSchema, counterSchema],
		defaultValues: {
			logo: undefined,
			name: '',
			name_ar: '',
			orgLevelsCounter: 1,
			levels: [{name_en: '', name_ar: ''}]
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
		if (targetCount > currentLength) {
			for (let i = currentLength; i < targetCount; i++) {
				append({name_en: '', name_ar: ''});
			}
		} else if (targetCount < currentLength) {
			for (let i = currentLength - 1; i >= targetCount; i--) {
				remove(i);
			}
		}
	};

	useEffect(() => {
		synchronizeLevels({targetCount: levelsCount || 0});
	}, [levelsCount, fields.length, append, remove]);

	const handleLevelsCountChange = ({type}: {type: 'increment' | 'decrement'}) => {
		const current = levelsCount || 0;
		let next = current;
		if (type === 'increment') next = current + 1;
		if (type === 'decrement' && current > 1) next = current - 1;

		if (next !== current) {
			setValue('orgLevelsCounter', next);
		}
	};

	const generateOrgStructurePayload = ({data}: {data: IOrgStructureFormData}): IOrgStructurePayload => {
		const rootName = defaultLangAbbr === 'ar' ? data.name_ar : data.name;

		return {
			name: rootName,
			orgLevelsCounter: data.orgLevelsCounter,
			levels: data.levels.map((level, index) => ({
				name: defaultLangAbbr === 'ar' ? level.name_ar : level.name_en,
				order: index + 1
			})),
			logo: {
				logo: data?.logo || '',
				translations: {
					EN: data?.logo || ''
				}
			},
			main: false,
			translations: {
				AR: {name: data.name_ar},
				EN: {name: data.name}
			}
		};
	};

	const orgStructureSubmissionActions = ({data}: {data: IOrgStructureFormData}) => {
		const payload = generateOrgStructurePayload({data});

		return {
			create: async () => {
				setIsLoading(true);
				resetErrors();
				try {
					await kbFetch(ORG_STRUCTURE_API_LINKS.CREATE_ORG_STRUCTURE, {
						method: 'POST',
						payload
					});

					showSuccessToast({
						t,
						message: t('new_org_structure_form_added_successfully')
					});

					await revalidateByBaseApiKeys({
						keysToRevalidate: [ORG_STRUCTURE_API_LINKS.GET_ORG_STRUCTURE],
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
			}
		};
	};

	const onSubmit = async (data: IOrgStructureFormData) => {
		const actions = orgStructureSubmissionActions({data});
		await actions.create();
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
		tabs: LANGUAGES_TABS,
		nameEnSchema,
		nameArSchema,
		logoSchema,
		defaultLangAbbr,
		setActiveTab,
		setActiveStep,
		handleLevelsCountChange,
		onSubmit
	};
};
