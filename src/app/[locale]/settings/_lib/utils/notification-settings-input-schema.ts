import {INPUT_TYPE} from '@/core/constants/inputs.constant';
import {InputSchema} from '@/core/ui/components/models/input-base.type';

export const getNotificationInputSchema = ({
	t
}: {
	t: (_key: string) => string;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.SWITCH,
			label: t('job_recommendation_daily'),
			name: 'jobRecommendation',
			size: 'sm'
		},
		{
			inputType: INPUT_TYPE.SWITCH,
			label: t('job_status_updates'),
			name: 'jobStatusUpdate',
			size: 'sm'
		},
		{
			inputType: INPUT_TYPE.SWITCH,
			label: t('viewed_profile_updates'),
			name: 'profileViewed',
			size: 'sm'
		},
		{
			inputType: INPUT_TYPE.SWITCH,
			label: t('jobs_messages_from_recruiters'),
			name: 'recruitersJobsAndMessages',
			size: 'sm'
		},
		{
			inputType: INPUT_TYPE.SWITCH,
			label: t('promotional_mail'),
			name: 'promotionalMail',
			size: 'sm'
		}
	];
};
