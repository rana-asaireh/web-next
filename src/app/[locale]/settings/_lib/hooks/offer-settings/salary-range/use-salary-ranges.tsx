import React, {useState} from 'react';
import {useSearchParams} from 'next/navigation';
import {useLocale, useTranslations} from 'next-intl';
import {OFFER_API_LINKS} from '@settings/_lib/constants/api';
import {
	ISalaryRange,
	ISalaryRangesList,
	ISalaryRangesReturns,
	ISalaryScaleLevel
} from '@settings/_lib/models/offer-settings/salary-range.interface';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {getSalaryRangeTableHead} from '@settings/_lib/utils/offer-settings/salary-range/salary-range';
import {IKbTableHead, KbTruncatedText} from '@bloovo/web-core/ui';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {useDisclosure} from '@mantine/hooks';
import {SalaryRangeAction} from '@settings/_lib/components/salary-range/salary-range-action';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {SETTINGS_OFFERS_PERMISSIONS} from '@settings/_lib/permissions/settings.offers.permissions';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {useCurrentUserContext} from '@providers/current-user-provider';
import {hasPermissions} from '@users/_lib/utils/user-permissions';
import {useCurrentUser} from '@users/_lib/hooks/use-current-user';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';

export const useSalaryRanges = (): ISalaryRangesReturns => {
	const t = useTranslations('salary_range');
	const [isDeleteModalOpened, {open: onOpenDeleteModal, close: onCloseDeleteModal}] = useDisclosure(false);
	const [isSubmitModalOpened, {open: onOpenSubmitModal, close: onCloseSubmitModal}] = useDisclosure(false);
	const [isPositionModalOpened, {open: onOpenPositionModal, close: onClosePositionModal}] = useDisclosure(false);
	const currentLang = useLocale().toUpperCase() as LANGUAGES_ABBREVIATION;
	const [selectedSalaryRange, setSelectedSalaryRange] = useState<ISalaryRange>();
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	const term = params.get('term');
	if (term) params.set('unit_name', term);
	const queryString = params.toString();
	const {data: salaryScaleLevels, isLoading: levelsLoading} = useKbFetch<ISalaryScaleLevel[]>({
		url: OFFER_API_LINKS.OFFER_LETTERS_SALARY_SCALE_LEVELS
	});
	const {data: salaryRangesData, isLoading: rangesLoading} = useKbFetch<ISalaryRangesList>({
		url: `${OFFER_API_LINKS.GET_SALARY_RANGES_LIST}?${queryString}`
	});
	const {settings: websiteSettings} = useWebsiteSettings();
	const {userFullData: user} = useCurrentUserContext();
	const {currentUserPermissions: permissions} = useCurrentUser();

	const getTranslatedUnitName = (unit: ISalaryScaleLevel['units'][0]) =>
		getFieldTranslation({
			field: unit,
			locale: currentLang
		}) ?? unit.name;

	const processedLevels =
		salaryScaleLevels?.map((level: ISalaryScaleLevel) => ({
			...level,
			units: level.units.map((unit) => ({
				...unit,
				name: getTranslatedUnitName(unit)
			}))
		})) ?? [];
	const salaryScaleRangePermission =
		hasPermissions({
			requiredPermissions: [USER_PERMISSIONS.SALARY_RANGE_UPDATE, USER_PERMISSIONS.SALARY_RANGE_DELETE],
			userPermissions: permissions
		}) ||
		hasPermissions({
			requiredPermissions:
				SETTINGS_OFFERS_PERMISSIONS.canUpdateSalaryRangePositionSettings({websiteSettings, user})
					.requiredPermissions ?? [],
			userPermissions: permissions
		});

	const salaryRangeTableHead = getSalaryRangeTableHead({
		t,
		salaryScaleLevels,
		salaryScaleRangePermission
	}) as IKbTableHead;

	const openAddModal = () => {
		setSelectedSalaryRange(undefined);
		onOpenSubmitModal();
	};
	const deleteSalaryRange = ({item}: {item: ISalaryRange}) => {
		setSelectedSalaryRange(item);
		onOpenDeleteModal();
	};
	const editSalaryRange = ({item}: {item: ISalaryRange}) => {
		onOpenSubmitModal();
		setSelectedSalaryRange(item);
	};
	const positionSalaryRange = ({item}: {item: ISalaryRange}) => {
		setSelectedSalaryRange(item);
		onOpenPositionModal();
	};
	const salaryRangeTableBody = () => {
		if (!salaryRangesData?.docs?.length || !processedLevels?.length || !salaryRangeTableHead?.length) return [];
		const rows =
			salaryRangesData?.docs?.map((item: ISalaryRange) => {
				return salaryRangeTableHead?.map((header: {key: string; value: string}) => {
					const unit = item.units.find((unit) => unit.level.name === header.key);
					const translatedUnit =
						getFieldTranslation({
							field: unit,
							locale: currentLang
						}) || '';
					const range = `${item.range_from} - ${item.range_to}` || '';

					return {
						key: header?.key,
						value:
							header.key === 'actions' ? (
								<SalaryRangeAction
									item={item}
									deleteSalaryRange={deleteSalaryRange}
									editSalaryRange={editSalaryRange}
									positionSalaryRange={positionSalaryRange}
								/>
							) : header.key === 'range' ? (
								<KbTruncatedText tooltipText={range} textSchema={{maw: 240}}>
									{range}
								</KbTruncatedText>
							) : (
								<KbTruncatedText textSchema={{maw: 240, miw: 150}} tooltipText={translatedUnit}>
									{translatedUnit}
								</KbTruncatedText>
							)
					};
				});
			}) || [];

		return rows || [];
	};

	return {
		salaryRangesData,
		salaryRangeTableHead,
		tableBody: salaryRangeTableBody() || [],
		isLoading: levelsLoading || rangesLoading,
		selectedSalaryRange,
		openAddModal,
		onCloseDeleteModal,
		isDeleteModalOpened,
		onCloseSubmitModal,
		isSubmitModalOpened,
		setSelectedSalaryRange,
		onClosePositionModal,
		isPositionModalOpened
	};
};
