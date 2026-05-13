import {Errors} from '@bloovo/web-core/models';
import {UseFormReturn} from 'react-hook-form';
import {InputSchema} from '@bloovo/web-core/ui';

export interface IInterviewsSettingsUpdatePayload {
	interview_evaluation_approval_enabled?: boolean;
	evaluation_form_refill_enabled?: boolean;
	can_fill_evaluation_before_time?: boolean;
	enable_interviewer_suggested_dates?: boolean;
	enable_automatic_detection_timezone?: boolean;
	enable_print_interview_details?: boolean;
	allow_hiring_managers_group_as_interviewers?: boolean;
	suggest_interview_date?: boolean;
	enable_interview_type_selection_for_hiring_manager?: boolean;
	show_last_org_unit_only_interview_easy_approval?: boolean;
	hide_org_easy_offer_approval?: boolean;
	default_values?: {
		interview_time_zone?: string | null;
	};
	outlook_provider_url?: string;
	online_meeting?: Record<string, IInterviewOnlineMeetingPayloadEntry>;
}

export interface IInterviewsSettingsFormValues extends Omit<
	IInterviewsSettingsUpdatePayload,
	'default_values' | 'online_meeting'
> {
	interview_time_zone?: string;
	meeting_zoom_link?: string;
	meeting_zoom_passcode?: string;
	meeting_teams_link?: string;
	meeting_teams_passcode?: string;
	meeting_google_meet_link?: string;
	meeting_google_meet_passcode?: string;
	meeting_webex_link?: string;
	meeting_webex_passcode?: string;
	meeting_other_link?: string;
	meeting_other_passcode?: string;
}

export interface IInterviewOnlineMeetingPayloadEntry {
	type: string;
	link: string;
	passcode: string;
}

export interface IUseInterviewsSettingsFormReturn {
	methods: UseFormReturn<IInterviewsSettingsFormValues>;
	loading: boolean;
	error: Errors | null;
	visibleToggleSchemas: InputSchema[];
	handleUpdateInterviewsSettings: (values: IInterviewsSettingsFormValues) => Promise<void>;
}
