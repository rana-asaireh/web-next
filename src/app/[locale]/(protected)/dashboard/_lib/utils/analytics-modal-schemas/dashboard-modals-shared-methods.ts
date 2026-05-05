import {formatDate as formatDateCore, getDaysDifference, isNullable} from '@bloovo/web-core/utils';
import {RawApiData} from '@dashboard/_lib/models/dashboard.type';

// ensureSafeObject({ val: { a: 1 } }) → { a: 1 }
// ensureSafeObject({ val: [1, 2] })   → {}
// ensureSafeObject({ val: null })     → {}
export const ensureSafeObject = (val: unknown): RawApiData =>
	val && typeof val === 'object' && !Array.isArray(val) ? (val as RawApiData) : {};

// toArray({ val: [{ id: 1 }] }) → [{ id: 1 }]
// toArray({ val: null })        → []
export const toArray = (val: unknown): RawApiData[] => (Array.isArray(val) ? (val as RawApiData[]) : []);

// getRemainingDays({ joiningDateStr: '2025-05-10' }) → '6'  (when today is 2025-05-04)
// getRemainingDays({ joiningDateStr: '2025-05-01' }) → ''   (past date)
// getRemainingDays({})  → ''
export const getRemainingDays = ({joiningDateStr}: {joiningDateStr?: string}): string => {
	if (!joiningDateStr) return '';

	const diffDays = getDaysDifference({endDate: joiningDateStr});

	return diffDays > 0 ? String(diffDays) : '';
};

// getInductionDate({ joiningDateStr: '2025-05-10', locale: 'en' }) → '11 May, 2025'
// getInductionDate({})  → ''
export const getInductionDate = ({joiningDateStr, locale}: {joiningDateStr?: string; locale?: string}): string => {
	if (!joiningDateStr) return '';

	const inductionDate = new Date(joiningDateStr);
	inductionDate.setDate(inductionDate.getDate() + 1);

	return formatDateCore({dateString: inductionDate.toISOString(), locale: (locale || 'EN').toUpperCase()});
};

// getTranslation({ translations: { en: { title: 'Hello' }, ar: { title: 'مرحبا' } }, locale: 'en' }) → { title: 'Hello' }
// getTranslation({ translations: null, locale: 'en' })  → {}
export const getTranslation = (translations: unknown, locale: string): RawApiData =>
	ensureSafeObject(ensureSafeObject(translations)[locale]);

// formatDashboardValue(42)        → '42'
// formatDashboardValue(0)         → '-'
// formatDashboardValue(null)      → '-'
// formatDashboardValue(undefined) → '-'
export const formatDashboardValue = (val: number | string | undefined | null): string => {
	if (isNullable({value: val}) || val === 0 || val === '0') return '-';

	return String(val);
};
