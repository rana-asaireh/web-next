import {useDisclosure} from '@mantine/hooks';
import {kbFetch} from '@bloovo/web-core/utils';
import {EVALUATION_FORM_API_LINKS} from '@settings/_lib/constants/api';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {IEvaluationFormLayout, IEvaluationFormTheme} from '@settings/_lib/models/evaluation-form.interface';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';

export const useEvaluationFormThemeCard = (): {
	isPreviewModalOpen: boolean;
	activeLayoutContent?: string;
	openPreviewModal: () => void;
	closePreviewModal: () => void;
	setThemeAsActive: ({evaluationFormTheme}: {evaluationFormTheme: IEvaluationFormTheme}) => Promise<void>;
} => {
	const [isPreviewModalOpen, {open: openPreviewModal, close: closePreviewModal}] = useDisclosure(false);
	const {data: activeLayout} = useKbFetch<IEvaluationFormLayout>({
		url: EVALUATION_FORM_API_LINKS.GET_ACTIVE_LAYOUT,
		shouldHitApi: isPreviewModalOpen
	});

	const setThemeAsActive = async ({evaluationFormTheme}: {evaluationFormTheme: IEvaluationFormTheme}) => {
		const {_id, active} = evaluationFormTheme;
		if (active) return;
		await kbFetch(EVALUATION_FORM_API_LINKS.SET_THEME_AS_ACTIVE(_id), {
			method: 'PUT',
			payload: {
				...evaluationFormTheme,
				active: true
			}
		});
		await revalidateByBaseApiKeys({keysToRevalidate: [EVALUATION_FORM_API_LINKS.GET_ALL_THEMES]});
	};

	return {
		isPreviewModalOpen,
		activeLayoutContent: activeLayout?.content,
		openPreviewModal,
		closePreviewModal,
		setThemeAsActive
	};
};
