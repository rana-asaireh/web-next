export const APPROVAL_FLOW_OPTIONS = [
	{title: 'approvers_first', approvers_first: true},
	{title: 'candidate_first', approvers_first: false}
];

export const HEADER_MAPPING: Record<string, {key: string; isTranslation?: boolean}> = {
	'Salary Scale Level': {key: 'Salary Scale Level'},
	'unit name (english)': {key: 'en', isTranslation: true},
	'unit name (arabic)': {key: 'ar', isTranslation: true},
	'parent unit': {key: 'parent'},
	'approvers / optional': {key: 'approvers'}
};

export const HEADER_ARABIC_MAPPING: Record<string, {key: string; isTranslation?: boolean}> = {
	'سلم الرواتب': {key: 'سلم الرواتب'},
	'اسم الوحدة (إنجليزي)': {key: 'en', isTranslation: true},
	'اسم الوحدة (عربي)': {key: 'ar', isTranslation: true},
	'اصل الوحدة': {key: 'parent'},
	'الموافقون / اختياري': {key: 'approvers'}
};
export const DATA_START_COL_INDEX = 2;
