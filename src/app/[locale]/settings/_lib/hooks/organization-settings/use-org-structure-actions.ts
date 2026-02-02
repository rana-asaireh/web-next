import {useState, useEffect} from 'react';
import {useFieldArray, useWatch} from 'react-hook-form';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {
	getOrgStructureNameEnSchema,
	getOrgStructureNameArSchema,
	getOrgStructureLogoSchema,
	getOrgStructureLogoArSchema,
	getOrgStructureCounterSchema
} from '@settings/_lib/utils/org-structure/org-structure-schema';
import {
	generateOrgStructurePayload,
	getLanguageTabs,
	mapOrgStructureToFormData
} from '@settings/_lib/utils/org-structure/org-structure';
import {showSuccessToast, kbFetch} from '@bloovo/web-core/utils';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {useLanguages} from '@settings/_lib/hooks/use-languages';
import {ORG_STRUCTURE_API_LINKS} from '@settings/_lib/constants/api';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {useParams, useRouter} from 'next/navigation';
import useOrgStructureDetails from './org-structure/use-org-structure-details';
import {ORG_STRUCTURE_SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {TranslationValues, useTranslations} from 'next-intl';
import {
	IOrgStructure,
	IOrgStructureFormData,
	IOrgStructurePayload,
	IUseOrgStructureActionsReturn
} from '@settings/_lib/models/org-structure/org-structure.interface';
import {SETTINGS_ORGANIZATIONS_PERMISSIONS} from '@settings/_lib/permissions/settings.organizations.permissions';
import {useError, useRouteHistory} from '@bloovo/web-core/hooks';
import {OrgStructureActionType} from '@settings/_lib/models/org-structure/org-structure.type';
import {useKbLogo} from '@core-adapter/_lib/components/kb-logo/hooks/use-kb-logo';

export const useOrgStructureActions = ({org}: {org?: IOrgStructure} = {}): IUseOrgStructureActionsReturn => {
	const t = useTranslations('org_structure_settings');
	const router = useRouter();
	const params = useParams();
	const orgId = params?.orgId as string | undefined;
	const {languages, defaultLanguage} = useLanguages();
	const {logoKey} = useKbLogo({});
	const {error, setErrors, resetErrors} = useError();
	const {redirectToPreviousRoute} = useRouteHistory({router});
	const [activeTab, setActiveTab] = useState<string>('EN');
	const [activeStep, setActiveStep] = useState<string | number>(0);
	const [isLoading, setIsLoading] = useState(false);

	const {organization, isLoading: isOrgLoading} = useOrgStructureDetails({id: orgId || ''});

	const defaultLangAbbr = defaultLanguage?.abbreviation;
	const nameEnSchema = getOrgStructureNameEnSchema({t});
	const nameArSchema = getOrgStructureNameArSchema({t});
	const logoSchema = getOrgStructureLogoSchema({t});
	const logoArSchema = getOrgStructureLogoArSchema({t});
	const counterSchema = getOrgStructureCounterSchema({t});

	const methods = useZodForm<IOrgStructureFormData>({
		inputSchema: [logoSchema, logoArSchema, nameEnSchema, nameArSchema, counterSchema],
		defaultValues: {
			logo: undefined,
			logo_ar: undefined,
			name: '',
			name_ar: '',
			orgLevelsCounter: 1,
			levels: [{name_en: '', name_ar: ''}]
		}
	});

	const {control, setValue, reset} = methods;

	useEffect(() => {
		if (orgId && organization?._id && !isOrgLoading) {
			const formData = mapOrgStructureToFormData({organization, logoKey});
			reset(formData);
		}
	}, [orgId, organization?._id, isOrgLoading]);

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

	const handleIncrement = () => {
		const current = levelsCount || 0;
		setValue('orgLevelsCounter', current + 1);
	};

	const handleDecrement = () => {
		const current = levelsCount || 0;
		if (current > 0) {
			setValue('orgLevelsCounter', current - 1);
		}
	};

	const orgStructureActions = ({payload, orgId: actionOrgId}: {payload?: IOrgStructurePayload; orgId?: string}) => {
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
			},
			delete: async () => {
				await kbFetch(ORG_STRUCTURE_API_LINKS.DELETE_ORG_STRUCTURE({id: actionOrgId ?? '', restore: false}), {
					method: 'DELETE'
				});
			},
			restore: async () => {
				await kbFetch(ORG_STRUCTURE_API_LINKS.DELETE_ORG_STRUCTURE({id: actionOrgId ?? '', restore: true}), {
					method: 'DELETE'
				});
			}
		};
	};

	const getSuccessMessage = ({
		actionType,
		name = ''
	}: {
		actionType: OrgStructureActionType;
		name?: string;
	}): string => {
		const messageKeys: Record<OrgStructureActionType, string> = {
			create: 'new_org_structure_form_added_successfully',
			update: 'org_structure_updated_successfully',
			delete: 'delete_success_message',
			restore: 'restore_success_message'
		};

		return t(messageKeys[actionType], {name});
	};

	const getKeysToRevalidate = ({actionType}: {actionType?: OrgStructureActionType} = {}): string[] => {
		if (actionType === 'update' && orgId) {
			return [ORG_STRUCTURE_API_LINKS.GET_ORG_STRUCTURE, ORG_STRUCTURE_API_LINKS.GET_ORG_STRUCTURE_BY_ID(orgId)];
		}

		return [ORG_STRUCTURE_API_LINKS.GET_ORG_STRUCTURE];
	};

	const onSubmit = async (data: IOrgStructureFormData): Promise<void> => {
		setIsLoading(true);
		resetErrors();

		const actionType = orgId ? 'update' : 'create';

		try {
			const payload = generateOrgStructurePayload({data, defaultLangAbbr, logoKey});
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

	const handleOrgStructureAction = async ({actionType}: {actionType: OrgStructureActionType}): Promise<void> => {
		const actionOrgId = org?._id ?? '';
		const actions = orgStructureActions({orgId: actionOrgId});

		await actions[actionType]();

		await revalidateByBaseApiKeys({
			keysToRevalidate: getKeysToRevalidate()
		});

		showSuccessToast({
			message: getSuccessMessage({actionType, name: org?.name ?? ''})
		});
	};

	const getModalTranslations = (key: string, values?: TranslationValues): string => {
		const orgName = org?.name ?? '';
		const overrides: Record<string, () => string> = {
			delete_content: () => t('delete_content', {name: orgName}),
			restore_content: () => t('restore_content', {name: orgName})
		};

		return overrides[key]?.() ?? t(key, values);
	};

	const requiredPermissions = {
		add: SETTINGS_ORGANIZATIONS_PERMISSIONS.canCreateOrganization().requiredPermissions ?? [],
		edit: SETTINGS_ORGANIZATIONS_PERMISSIONS.canUpdateOrganization().requiredPermissions ?? [],
		deleteRestore: SETTINGS_ORGANIZATIONS_PERMISSIONS.canDeleteOrganization().requiredPermissions ?? []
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
		languages: getLanguageTabs({languages}),
		nameEnSchema,
		nameArSchema,
		logoSchema,
		logoArSchema,
		defaultLangAbbr,
		orgId,
		requiredPermissions,
		setActiveTab,
		setActiveStep,
		handleIncrement,
		handleDecrement,
		onSubmit,
		handleOrgStructureAction,
		getModalTranslations
	};
};
