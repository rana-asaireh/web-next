'use client';

import {useState} from 'react';
import {useWatch} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {IKbOption} from '@bloovo/web-core/ui';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {TECHNICAL_SUPPORT_APIS} from '@system-admin/_lib/constants/apis';
import {getTechnicalSupportDeleteSchema} from '@system-admin/_lib/utils/technical-support-delete-records-schema';
import {
	ITechnicalSupportDeleteRecordsFormHookReturn,
	ITechnicalSupportDeleteRecordsFormValues
} from '@system-admin/_lib/models/technical-support.interface';

export const useTechnicalSupportDeleteRecordsForm = (): ITechnicalSupportDeleteRecordsFormHookReturn => {
	const t = useTranslations('technical_support');
	const [modelObjectInputCacheId, setModelObjectInputCacheId] = useState<number>(Math.random());
	const {data: modulesData, isLoading: isLoadingModules} = useKbFetch<string[]>({
		url: TECHNICAL_SUPPORT_APIS.GET_MODELS
	});
	const modelOptions: IKbOption[] = (modulesData ?? []).map((name) => ({
		id: name,
		value: name,
		label: name
	}));
	const validationSchema = getTechnicalSupportDeleteSchema({
		t,
		modelOptions: [],
		idsApiPath: undefined,
		modelDisabled: false
	});
	const methods = useZodForm<ITechnicalSupportDeleteRecordsFormValues>({
		inputSchema: validationSchema
	});
	const selectedModel = useWatch({control: methods.control, name: 'model'});
	const baseIdsApiPath = selectedModel ? TECHNICAL_SUPPORT_APIS.GET_MODEL_IDS(selectedModel) : undefined;
	const idsApiPath = baseIdsApiPath
		? `${baseIdsApiPath}${baseIdsApiPath.includes('?') ? '&' : '?'}_cached=${modelObjectInputCacheId}`
		: undefined;
	const deleteRecordsSchema = getTechnicalSupportDeleteSchema({
		t,
		modelOptions,
		idsApiPath,
		modelDisabled: isLoadingModules
	});
	const getDeleteFormValues = () => ({
		selectedModel: methods.getValues('model'),
		ids: methods.getValues('ids')
	});
	const onAfterRecordsDeleted = () => {
		methods.setValue('ids', []);
	};

	return {
		methods,
		deleteRecordsSchema,
		getDeleteFormValues,
		onAfterRecordsDeleted,
		selectedModel,
		idsApiPath,
		modelObjectInputCacheId,
		setModelObjectInputCacheId
	};
};
