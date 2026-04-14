import {ITranslateFunction} from '@bloovo/web-core/models';
import {IElasticHit, IElasticResponse, InputSchema, ITranslations} from '@bloovo/web-core/ui';
import {UseFormReturn, FieldValues} from 'react-hook-form';

export interface IPublicJobHit extends IElasticHit {
	_source: IPublicJobSource;
	is_applied?: boolean;
	score?: number;
}

export interface IPublicJobSource {
	translations: Record<string, {title: string}>;
	basic_details: {
		title: string;
		org_structure_units: IOrgStructureUnit[];
		org_structure: IOrgStructure;
	};
	extra_details: {
		job_city: IJobLocation[];
		job_country: IJobLocation;
		salary_currency: ISalaryCurrency;
		expiry_date: string;
		publishedDate?: string;
		publishing_date?: string;
		expected_monthly_salary_from?: number | string;
		expected_monthly_salary_to?: number | string;
		converted_expected_monthly_salary_from?: number | string;
		converted_expected_monthly_salary_to?: number | string;
		min_salary?: number | string;
		max_salary?: number | string;
		is_applied?: boolean;
		score?: number;
		converted_currency?: string;
		currency?: ISalaryCurrency;
	};
	hidden_fields: {
		monthly_salary_range: boolean;
		org_structure_units: string[];
	};
	is_applied?: boolean;
	score?: number;
	publishing_date?: string;
}

export interface IOrgStructureUnit {
	_id: string;
	translations: ITranslations;
	name: string;
}

export interface IOrgStructure {
	logo: {
		logo: string;
		translations: ITranslations;
	};
	name: string;
	translations: ITranslations;
}

export interface IJobLocation {
	_id: string;
	job_seeker: string;
	job_post: string;
	translations: ITranslations;
	nationality_translations?: ITranslations;
}

export interface ISalaryCurrency {
	_id: string;
	name: string;
	symbol: string;
	abbreviation: string;
	translations: ITranslations;
}

export interface IPublicJobSearchResponse extends IElasticResponse {
	hits: {
		total: {value: number; relation: string};
		hits: IPublicJobHit[];
	};
}

export interface PublicJobReferModalProps {
	jobId: string;
	jobTitle: string;
	opened: boolean;
	onClose: () => void;
}

export interface PublicJobInfoSectionProps {
	title: string;
	company: string;
	location: string;
	postedOn?: string | null;
	closesOn?: string | null;
	showFullDates?: boolean;
	t: ITranslateFunction;
}

export interface PublicJobSalaryProps {
	canDisplay: boolean;
	currency?: string;
	range?: string;
	convertedCurrency?: string;
	convertedRange?: string;
	monthLabel: string;
	notFoundLabel: string;
}
export interface IUsePublicJobCardResult {
	t: ITranslateFunction;
	isAuthenticated: boolean;
	jobId: string;
	title: string;
	company: string;
	logoSrc: string | undefined;
	locationText: string;
	daysAgoText: string;
	postedOnText: string | null;
	closeDateText: string | null;
	isApplied: boolean | undefined;
	isAllShareOptionsOff: boolean;
	monthlySalaryRange: string;
	convertedMonthlySalaryRange: string;
	canDisplayMonthlySalaryRange: boolean;
	decodedCurrencyAbbreviation: string;
	convertedCurrency: string;
}

export interface IUsePublicJobReferModalResult {
	opened: boolean;
	methods: UseFormReturn<FieldValues>;
	loading: boolean;
	submitError: string | null;
	inputSchema: InputSchema[];
	isUploading: boolean;
	loadingDelete: boolean;
	open: () => void;
	handleClose: () => Promise<void>;
	onSubmit: (data: FieldValues) => Promise<void>;
	onFileUploadStart: (params: {key: string}) => void;
	onFileUploadEnd: (params: {key: string; fileId?: string}) => void;
}

export interface ISocialShareOption {
	id: string;
	icon: string;
	color: string;
	href: string;
	visible: boolean;
}

export interface IUsePublicJobShareModalResult {
	t: ITranslateFunction;
	socialOptions: ISocialShareOption[];
	email: string;
	isSubmitting: boolean;
	isLoggedIn: boolean;
	showEmailIcon: boolean;
	isAllShareOptionsOff: boolean;
	setEmail: (email: string) => void;
	handleSocialShare: (href: string, source: string) => void;
	handleEmailShare: () => Promise<void>;
}

export interface IPublicJobActionsProps {
	jobId: string;
	isApplied: boolean;
	isGuest: boolean;
	showShare: boolean;
	labels: {
		applied: string;
		viewDetails: string;
		viewAndApply: string;
	};
}

export interface ISocialOption {
	id: string;
	icon: string;
	color: string;
	href: string;
	visible: boolean;
}

export interface IPublicJobShareModalProps {
	opened: boolean;
	jobId: string;
	url: string;
	onClose: () => void;
}
