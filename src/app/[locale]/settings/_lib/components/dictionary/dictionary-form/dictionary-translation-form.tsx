import {Box, Stack, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {getDictionaryFormSchema} from '@settings/_lib/utils/dictionary-schema';
import JbInputsRenderer from '@/core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import JbModal from '@/core/ui/components/jb-modal/jb-modal';
import JbBlockquoteMessage from '@/core/ui/components/jb-blockquote-message/jb-blockquote-message';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';

const DictionaryTranslationForm = ({
	isOpenedModal,
	isLoadingDictionary,
	title,
	isEditMode = false,
	errorDictionary,
	onSubmit,
	onClose
}: {
	isOpenedModal: boolean;
	isLoadingDictionary: boolean;
	title: string;
	isEditMode?: boolean;
	errorDictionary: Error | null;
	onSubmit: () => void;
	onClose: () => void;
}): React.ReactNode => {
	const t = useTranslations('settings_dictionary');
	const dictionaryFormSchema = getDictionaryFormSchema({t, isEditMode});

	return (
		<JbModal
			modalSchema={{
				size: 'sm',
				growSubmitButtons: true,
				title
			}}
			isModalFooterDisabled={isLoadingDictionary}
			opened={isOpenedModal}
			setOpened={onClose}
			onSubmitClick={onSubmit}
		>
			<Stack>
				{dictionaryFormSchema?.map(
					({component: Component, ...schema}) => (
						<Box key={schema.name}>
							{Component ? (
								<Component schema={schema}></Component>
							) : (
								<JbInputsRenderer inputSchema={schema} />
							)}
						</Box>
					)
				)}
			</Stack>
			{errorDictionary?.message && (
				<JbBlockquoteMessage>
					<Text c={LAYOUT_COLORS.DANGER_COLOR}>
						{errorDictionary?.message}
					</Text>
				</JbBlockquoteMessage>
			)}
		</JbModal>
	);
};

export default DictionaryTranslationForm;
