import {Errors, LanguagesAbbreviations} from '@bloovo/web-core/models';
import {
	IElasticResponse,
	IKbTableBodyRow,
	IKbListCardItem
} from '@bloovo/web-core/ui';
import {FieldValues} from 'react-hook-form';

export interface IDictionaryCategory {
	_id: string;
	name: string;
	key: string;
	translations: {
		[key: string]: {
			name: string;
		};
	};
}
export interface IDictionaries extends IElasticResponse {
	docs: IDictionary[];
	totalPages: number;
	totalDocs: number;
}
export interface IDictionary extends Omit<IKbListCardItem, 'translations'> {
	_id: string;
	key: string;
	category: IDictionaryCategory;
	value: IDictionaryValue[];
	translations?: IDictionaryTranslation;
	canDeleted: boolean;
	canRestore?: boolean;
}
export interface IDictionaryValue {
	_id: string;
	value: string;
	category: IDictionaryCategory;
	lang: {
		_id: string;
		name: string;
		abbreviation: LanguagesAbbreviations;
	};
}
export interface IDictionaryTranslation {
	AR: {value: string; _id?: string};
	EN: {value: string; _id?: string};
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
	}) => IKbTableBodyRow;
	syncTranslation: () => Promise<void>;
}

export interface DictionaryModalFooterProps {
	onClose: () => void;
	onSubmit: () => void;
	submitDisabled?: boolean;
	submitLoading?: boolean;
}
