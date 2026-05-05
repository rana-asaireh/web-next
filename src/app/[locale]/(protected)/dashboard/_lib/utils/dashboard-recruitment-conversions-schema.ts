import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {DASHBOARD_API} from '@dashboard/_lib/constants/dashboard-api.constants';
import {IKbOptionsCallBackParams} from '@bloovo/web-core/inputs';
import {InputSchema, IKbOption} from '@bloovo/web-core/ui';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IJobRecord, IRecruiterOption} from '@dashboard/_lib/models/dashboard-recruitment-conversions.interface';

export const getRecruitmentConversionsRecruiterSchema = ({t}: {t: ITranslateFunction}): InputSchema => ({
	name: 'rc_recruiters',
	label: t('recruiter'),
	placeholder: t('select'),
	inputType: INPUT_TYPE.DROPDOWN,
	SWRConfig,
	multiselect: true,
	searchable: true,
	clearable: true,
	dropdownConfig: {
		api: DASHBOARD_API.RECRUITERS,
		searchTermKey: 'name'
	},
	options: ({data}: IKbOptionsCallBackParams): IKbOption[] => {
		const recruiters = (data as IRecruiterOption[]) || [];

		return recruiters.map((recruiter) => ({
			id: recruiter._id,
			value: recruiter._id,
			label: recruiter.full_name || ''
		}));
	}
});

export const getRecruitmentConversionsJobSchema = ({
	t,
	locale
}: {
	t: ITranslateFunction;
	locale: string;
}): InputSchema => ({
	name: 'rc_jobs',
	label: t('job'),
	placeholder: t('select'),
	inputType: INPUT_TYPE.DROPDOWN,
	SWRConfig,
	multiselect: true,
	searchable: true,
	clearable: true,
	dropdownConfig: {
		api: DASHBOARD_API.JOBS_TITLES_WITH_RECRUITERS
	},
	options: ({data}: IKbOptionsCallBackParams): IKbOption[] => {
		const jobs = (data as IJobRecord[]) || [];

		return jobs.map((job) => ({
			id: job._id,
			value: job._id,
			label:
				getFieldTranslation({field: job, translationKey: 'job_title', locale}) ||
				job.basic_details?.title ||
				job._id
		}));
	}
});
