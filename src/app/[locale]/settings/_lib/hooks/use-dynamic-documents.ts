'use client';

import {useState} from 'react';
import {usePathname, useRouter, useSearchParams} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {DYNAMIC_DOCUMENTS_API} from '../constants/api';
import {
	FilterStatusOptions,
	IDynamicDocument,
	IDynamicDocuments,
	IDynamicDocumentsList
} from '@settings/_lib/models/dynamic-documents-interface';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {IKbOption} from '@bloovo/web-core/ui';
import {
	kbFetch,
	revalidateByBaseApiKeys,
	showSuccessToast
} from '@bloovo/web-core/utils';

export const useDynamicDocuments = (): IDynamicDocuments => {
	const router = useRouter();
	const pathname = usePathname();
	const searchParams = useSearchParams();
	const t = useTranslations('dynamic_document');
	const [modalState, setModalState] = useState<{
		opened: boolean;
		doc: IDynamicDocument | null;
	}>({
		opened: false,
		doc: null
	});
	const queryString = searchParams.toString();
	const dynamicDocApi = `${DYNAMIC_DOCUMENTS_API.GET_ALL}?${queryString}`;
	const {data: documentsData, isLoading} = useKbFetch<IDynamicDocumentsList>({
		url: dynamicDocApi
	});
	const handlePageChange = (newPage: number) => {
		const params = new URLSearchParams(searchParams);
		params.set('page', String(newPage));
		router.push(`${pathname}?${params.toString()}`);
	};

	const handleSearch = ({
		query: newQuery,
		filter: newFilter
	}: {
		query: string;
		filter: string;
	}) => {
		const params = new URLSearchParams(searchParams);
		params.set('term', newQuery);
		params.set('filter', newFilter);
		params.set('page', '1');
		router.push(`${pathname}?${params.toString()}`);
	};

	const handleEdit = (doc: IDynamicDocument) => {
		router.push(`${pathname}/update/${doc._id}`);
	};

	const openDeleteModal = (doc: IDynamicDocument) => {
		setModalState({opened: true, doc});
	};

	const closeDeleteModal = () => {
		setModalState({opened: false, doc: null});
	};
	const revalidateAdminAccessRequestsData = async () => {
		await revalidateByBaseApiKeys({
			keysToRevalidate: [DYNAMIC_DOCUMENTS_API.GET_ALL],
			revalidate: true
		});
	};
	const handleDeleteConfirm = async ({item}: {item: IDynamicDocument}) => {
		if (!item) return;
		const {_id, deleted} = item;
		await kbFetch(
			`${DYNAMIC_DOCUMENTS_API.DELETE(_id)}?_restore=${deleted}`,
			{
				method: 'DELETE'
			}
		);
		showSuccessToast({
			message: t(
				deleted
					? 'dynamic_document_restored_successfully'
					: 'dynamic_document_deleted_successfully'
			)
		});
		await revalidateAdminAccessRequestsData();
	};
	const filterOptions = [
		{id: '1', label: t('all'), value: FilterStatusOptions.ALL},
		{id: '2', label: t('active'), value: FilterStatusOptions.ACTIVE},
		{id: '3', label: t('deleted'), value: FilterStatusOptions.DELETED}
	] as IKbOption[];

	return {
		documents: documentsData?.docs || [],
		page: documentsData?.page,
		limit: documentsData?.limit,
		pages: documentsData?.pages,
		totalDocs: documentsData?.totalDocs,
		modalState,
		isLoading,
		handlePageChange,
		handleSearch,
		handleEdit,
		openDeleteModal,
		closeDeleteModal,
		handleDeleteConfirm,
		filterOptions
	};
};
