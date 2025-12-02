import {useState} from 'react';
import {useRouter} from 'next/navigation';
import {useDisclosure} from '@mantine/hooks';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {REQUISITION_SETTINGS_STRUCTURE_TYPE} from '@settings/_lib/constants/constants';
import {OFFER_REQUISITION_API_LINKS} from '@settings/_lib/constants/api';
import {OFFER_SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {IKbModalSchema, TypeModal} from '@bloovo/web-core/ui';
import {JobVacancyRequisitionStructureType} from '@settings/_lib/models/job-vacancy-requisition.type';
import {
	IUseOfferRequisitionClick,
	IUseOfferRequisitionClickReturn
} from '@settings/_lib/models/offer-requisition.interface';

export const useOfferRequisitionClick = ({
	t,
	isInRangeOrgStructure,
	isAboveRangeOrgStructure,
	isApproverFirst,
	rangeType,
	methods
}: IUseOfferRequisitionClick): IUseOfferRequisitionClickReturn => {
	const router = useRouter();
	const [opened, {open, close}] = useDisclosure(false);
	const [loading, setLoading] = useState(false);

	const handleCardClick = ({type}: {type: JobVacancyRequisitionStructureType}) => {
		const isFixed = type === REQUISITION_SETTINGS_STRUCTURE_TYPE[1].requisitionType;

		if (isFixed) {
			router.push(
				getRouteWithLocale({
					route: `${OFFER_SETTINGS_ROUTES.OFFER_REQUISITION}/${type}?inRange=${rangeType === 'in_range'}`
				})
			);
		} else {
			open(); // modal for org-based type
		}
	};

	const handleConfirm = () => {
		close();
		router.push(
			getRouteWithLocale({
				route: `${OFFER_SETTINGS_ROUTES.OFFER_REQUISITION}/org?inRange=${rangeType === 'in_range'}`
			})
		);
	};

	const handleCancel = async () => {
		close();
		await handleSubmitApprovers({
			payload: {
				in_range_org_structure: isInRangeOrgStructure,
				above_range_org_structure: isAboveRangeOrgStructure,
				approvers_first: isApproverFirst,
				above_range_final_approvers: [],
				in_range_final_approvers: [],
				auto_approve: methods.watch('auto_approval'),
				number_of_days: Number(methods.watch('number_of_days'))
			}
		});

		showSuccessToast({message: t('offer_requisition_approvers_update_message')});
	};

	const handleSubmitApprovers = async ({payload}: {payload: unknown}) => {
		setLoading(true);
		try {
			await kbFetch(OFFER_REQUISITION_API_LINKS.UPDATE_OFFER_REQUISITION, {
				method: 'PUT',
				payload
			});
		} finally {
			setLoading(false);
		}
	};

	const offerRequisitionModalSchema: IKbModalSchema = {
		title: t('confirmation'),
		type: 'submit' as TypeModal,
		submitLabel: t('yes'),
		closeLabel: t('no')
	};

	return {
		opened,
		offerRequisitionModalSchema,
		loading,
		open,
		close,
		handleCardClick,
		handleConfirm,
		handleCancel
	};
};
