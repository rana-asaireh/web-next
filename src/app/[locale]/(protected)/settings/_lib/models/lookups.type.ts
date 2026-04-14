import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {ILookup} from './lookups.interface';

type BaseLookupFormProps = {
	normalizeLookupValue?: LookupsValues;
	title?: string;
	opened: boolean;
	lookupType: LookupsType;
	selectedItemId?: string;
	t: ITranslateFunction;
	close: () => void;
	formInputsSchema: ({t, lookupType}: {t: ITranslateFunction; lookupType: LookupsType}) => InputSchema[];
	SubmitLookupFormComponent: React.ComponentType<{schemaForm: InputSchema[]}>;
};

export type AddLookupFormProps = BaseLookupFormProps & {
	modalHeaderTranslationKey?: string;
};
export type EditLookupFormProps = BaseLookupFormProps & {item: ILookup};

export type LookupsType = 'job_post' | 'job_seeker' | 'employer';
export type LookupsValues =
	| 'sectors'
	| 'countries'
	| 'cities'
	| 'educational-levels'
	| 'experience-levels'
	| 'genders'
	| 'marital-statuses'
	| 'visa-statuses'
	| 'skills'
	| 'languages'
	| 'notice-periods'
	| 'departments'
	| 'benefits'
	| 'certifications'
	| 'age-groups'
	| 'hospitals'
	| 'contract-types'
	| 'contract-periods'
	| 'job-types'
	| 'universities'
	| 'study-majors'
	| 'functional-areas'
	| 'hiring-sources'
	| 'hiring-types'
	| 'locations'
	| 'expected-salary-percentage-ranges'
	| 'rejection-reasons'
	| 'cancellation-reasons'
	| 'company'
	| 'company-sizes'
	| 'company-types'
	| 'company-classifications';
