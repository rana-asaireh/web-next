import {useLocale, useTranslations} from 'next-intl';
import {Errors, LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {useError} from '@bloovo/web-core/hooks';
import {kbFetch, prepareFormData, removeEmptyFields, showSuccessToast} from '@bloovo/web-core/utils';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {SETTINGS_API_LINKS} from '@settings/_lib/constants/api';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {LookupsType} from '@settings/_lib/models/lookups.type';
import {WEBSITE_SETTINGS_APIS} from '@system-admin/_lib/constants/apis';
import {INTERVIEW_ONLINE_MEETING_PLATFORM_KEYS} from '@system-admin/_lib/constants/constants';
import {
	IInterviewOnlineMeetingPayloadEntry,
	IInterviewsSettingsFormValues,
	IInterviewsSettingsUpdatePayload,
	IUseInterviewsSettingsFormReturn
} from '@system-admin/_lib/models/interviews-settings.interface';
import {
	getInterviewMeetingLinkPasscodeRowSchema,
	getInterviewsSettingsToggleSchemas,
	getInterviewTimeZoneSchema,
	getOutlookProviderUrlSchema,
	setPlatform
} from '@system-admin/_lib/utils/interviews-settings';

export const useInterviewsSettingsForm = (): IUseInterviewsSettingsFormReturn => {
	const t = useTranslations('website_settings');
	const locale = useLocale();
	const localeUpper = locale.toUpperCase();
	const {error, setErrors, resetErrors} = useError();
	const {settings} = useWebsiteSettings();
	const toggleSchemas = getInterviewsSettingsToggleSchemas({t});
	const timeZoneSchema = getInterviewTimeZoneSchema({t, locale: localeUpper});
	const zoomSchema = getInterviewMeetingLinkPasscodeRowSchema({
		t,
		linkFieldName: 'meeting_zoom_link',
		passcodeFieldName: 'meeting_zoom_passcode'
	});
	const teamsSchema = getInterviewMeetingLinkPasscodeRowSchema({
		t,
		linkFieldName: 'meeting_teams_link',
		passcodeFieldName: 'meeting_teams_passcode'
	});
	const googleMeetSchema = getInterviewMeetingLinkPasscodeRowSchema({
		t,
		linkFieldName: 'meeting_google_meet_link',
		passcodeFieldName: 'meeting_google_meet_passcode'
	});
	const webexSchema = getInterviewMeetingLinkPasscodeRowSchema({
		t,
		linkFieldName: 'meeting_webex_link',
		passcodeFieldName: 'meeting_webex_passcode'
	});
	const otherSchema = getInterviewMeetingLinkPasscodeRowSchema({
		t,
		linkFieldName: 'meeting_other_link',
		passcodeFieldName: 'meeting_other_passcode'
	});
	const outlookSchema = getOutlookProviderUrlSchema({t});

	const getDefaultValues = (): IInterviewsSettingsFormValues => {
		const {
			interview_evaluation_approval_enabled,
			evaluation_form_refill_enabled,
			can_fill_evaluation_before_time,
			enable_interviewer_suggested_dates,
			enable_automatic_detection_timezone,
			enable_print_interview_details,
			allow_hiring_managers_group_as_interviewers,
			suggest_interview_date,
			enable_interview_type_selection_for_hiring_manager,
			show_last_org_unit_only_interview_easy_approval,
			hide_org_easy_offer_approval,
			default_values,
			outlook_provider_url,
			online_meeting
		} = settings ?? {};
		const formData = {
			interview_evaluation_approval_enabled,
			evaluation_form_refill_enabled,
			can_fill_evaluation_before_time,
			enable_interviewer_suggested_dates,
			enable_automatic_detection_timezone,
			enable_print_interview_details,
			allow_hiring_managers_group_as_interviewers,
			suggest_interview_date,
			enable_interview_type_selection_for_hiring_manager,
			show_last_org_unit_only_interview_easy_approval,
			hide_org_easy_offer_approval,
			outlook_provider_url,
			interview_time_zone: default_values?.interview_time_zone,
			meeting_zoom_link: online_meeting?.[INTERVIEW_ONLINE_MEETING_PLATFORM_KEYS.ZOOM]?.link,
			meeting_zoom_passcode: online_meeting?.[INTERVIEW_ONLINE_MEETING_PLATFORM_KEYS.ZOOM]?.passcode,
			meeting_teams_link: online_meeting?.[INTERVIEW_ONLINE_MEETING_PLATFORM_KEYS.MICROSOFT_TEAMS]?.link,
			meeting_teams_passcode: online_meeting?.[INTERVIEW_ONLINE_MEETING_PLATFORM_KEYS.MICROSOFT_TEAMS]?.passcode,
			meeting_google_meet_link: online_meeting?.[INTERVIEW_ONLINE_MEETING_PLATFORM_KEYS.GOOGLE_MEET]?.link,
			meeting_google_meet_passcode:
				online_meeting?.[INTERVIEW_ONLINE_MEETING_PLATFORM_KEYS.GOOGLE_MEET]?.passcode,
			meeting_webex_link: online_meeting?.[INTERVIEW_ONLINE_MEETING_PLATFORM_KEYS.WEBEX]?.link,
			meeting_webex_passcode: online_meeting?.[INTERVIEW_ONLINE_MEETING_PLATFORM_KEYS.WEBEX]?.passcode,
			meeting_other_link: online_meeting?.[INTERVIEW_ONLINE_MEETING_PLATFORM_KEYS.OTHER]?.link,
			meeting_other_passcode: online_meeting?.[INTERVIEW_ONLINE_MEETING_PLATFORM_KEYS.OTHER]?.passcode
		};

		prepareFormData(formData, localeUpper as LANGUAGES_ABBREVIATION, '' as LookupsType);

		return formData as IInterviewsSettingsFormValues;
	};

	const methods = useZodForm<IInterviewsSettingsFormValues>({
		inputSchema: [
			...toggleSchemas,
			...timeZoneSchema,
			...zoomSchema,
			...teamsSchema,
			...googleMeetSchema,
			...webexSchema,
			...otherSchema,
			...outlookSchema
		],
		defaultValues: getDefaultValues(),
		validateDependencyFields: true
	});

	const suggestInterviewDate = methods.watch('suggest_interview_date');
	const interviewEvaluationApproval = methods.watch('interview_evaluation_approval_enabled');
	const visibleToggleSchemas = toggleSchemas.filter((item) => {
		if (item.name === 'evaluation_form_refill_enabled') return interviewEvaluationApproval;
		if (item.name === 'enable_interview_type_selection_for_hiring_manager') return suggestInterviewDate;

		return true;
	});

	const handleUpdateInterviewsSettings = async (values: IInterviewsSettingsFormValues): Promise<void> => {
		resetErrors();
		const data = {...values};
		removeEmptyFields({data, withEmptyStringRemoving: true});
		const {
			interview_time_zone,
			meeting_zoom_link,
			meeting_zoom_passcode,
			meeting_teams_link,
			meeting_teams_passcode,
			meeting_google_meet_link,
			meeting_google_meet_passcode,
			meeting_webex_link,
			meeting_webex_passcode,
			meeting_other_link,
			meeting_other_passcode,
			outlook_provider_url,
			...toggleValues
		} = data;

		const online_meeting: Record<string, IInterviewOnlineMeetingPayloadEntry> = {
			...setPlatform(INTERVIEW_ONLINE_MEETING_PLATFORM_KEYS.ZOOM, meeting_zoom_link, meeting_zoom_passcode),
			...setPlatform(
				INTERVIEW_ONLINE_MEETING_PLATFORM_KEYS.MICROSOFT_TEAMS,
				meeting_teams_link,
				meeting_teams_passcode
			),
			...setPlatform(
				INTERVIEW_ONLINE_MEETING_PLATFORM_KEYS.GOOGLE_MEET,
				meeting_google_meet_link,
				meeting_google_meet_passcode
			),
			...setPlatform(INTERVIEW_ONLINE_MEETING_PLATFORM_KEYS.WEBEX, meeting_webex_link, meeting_webex_passcode),
			...setPlatform(INTERVIEW_ONLINE_MEETING_PLATFORM_KEYS.OTHER, meeting_other_link, meeting_other_passcode)
		};

		const payload: IInterviewsSettingsUpdatePayload = {
			...toggleValues,
			evaluation_form_refill_enabled: !!(
				toggleValues.interview_evaluation_approval_enabled && toggleValues.evaluation_form_refill_enabled
			),
			enable_interview_type_selection_for_hiring_manager: !!(
				toggleValues.suggest_interview_date && toggleValues.enable_interview_type_selection_for_hiring_manager
			),
			default_values: {interview_time_zone: interview_time_zone || null},
			outlook_provider_url,
			...(Object.keys(online_meeting).length > 0 && {online_meeting})
		};
		try {
			await kbFetch(WEBSITE_SETTINGS_APIS.UPDATE_INTERVIEW_SETTINGS, {
				method: 'PATCH',
				payload
			});
			await revalidateByBaseApiKeys({
				keysToRevalidate: [SETTINGS_API_LINKS.SETTINGS]
			});
			showSuccessToast({
				message: t('interviews_settings_updated_successfully')
			});
		} catch (error) {
			setErrors(error as Errors);
		}
	};

	return {
		methods,
		loading: methods.formState.isSubmitting,
		error,
		visibleToggleSchemas,
		handleUpdateInterviewsSettings
	};
};
