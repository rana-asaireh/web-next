import {IElasticResponse} from '@/core/ui/components/models/elastic-search.interface';
import {FieldValues} from 'react-hook-form';
import {IJbTableBodyRow} from '@/core/ui/components/jb-table/models/jb-table.interface';
import {Errors} from '@/core/models/error.class';
import {ITranslatedEntity} from '@/core/ui/components/models/translation.interface';

export interface IDictionaries extends IElasticResponse {
	docs: IDictionary[];
}
export interface IDictionary {
	_id: string;
	key: string;
	translations: IDictionaryTranslation;
	category: ITranslatedEntity & {
		key: string;
	};
}
export interface IDictionaryTranslation {
	AR: {value: string};
	EN: {value: string};
}
export interface IUseDictionary {
	isLoadingFormDictionary: boolean;
	loadingDictionary: boolean;
	dictionaryData: IDictionaries | undefined;
	errorDictionary: Errors | null;
	isLoadingSyncDictionary: boolean;
	addTranslationDictionaryItem: ({
		fieldData,
		closeAddDictionaryModal
	}: {
		fieldData: FieldValues;
		closeAddDictionaryModal: () => void;
	}) => Promise<void>;
	editTranslationDictionaryItem: ({
		fieldData,
		id,
		closeEditDictionaryModal
	}: {
		fieldData: FieldValues;
		id: string;
		closeEditDictionaryModal: () => void;
	}) => Promise<void>;
	deleteTranslationDictionaryItem: ({
		id,
		closeDeleteDictionaryModal
	}: {
		id: string;
		closeDeleteDictionaryModal: () => void;
	}) => Promise<void>;
	getDictionaryTableBodyData: ({
		data
	}: {
		data: IDictionary[];
	}) => IJbTableBodyRow;
	syncTranslation: () => Promise<void>;
}
