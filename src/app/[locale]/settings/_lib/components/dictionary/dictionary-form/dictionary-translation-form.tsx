import {Box, Stack, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {getDictionaryFormSchema} from '@settings/_lib/utils/dictionary-schema';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbInputsRenderer, KbBlockquoteMessage} from '@bloovo/web-core/ui';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';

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
	const tCore = useTranslations('core');
	const dictionaryFormSchema = getDictionaryFormSchema({
		t,
		tCore,
		isEditMode
	});

	return (
		<KbModal
			modalSchema={{
				size: 'lg',
				title,
				closeIcon: true
			}}
			isModalFooterDisabled={isLoadingDictionary}
			opened={isOpenedModal}
			setOpened={onClose}
			onSubmitClick={onSubmit}
			allowedUserTypes={[USER_TYPE.ADMIN]}
			onCloseModal={onClose}
		>
			<Stack>
				{dictionaryFormSchema?.map(
					({component: Component, ...schema}) => (
						<Box key={schema.name}>
							{Component ? (
								<Component schema={schema}></Component>
							) : (
								<KbInputsRenderer inputSchema={schema} />
							)}
						</Box>
					)
				)}
			</Stack>
			{errorDictionary?.message && (
				<KbBlockquoteMessage>
					<Text c={LAYOUT_COLORS.DANGER_COLOR}>
						{errorDictionary?.message}
					</Text>
				</KbBlockquoteMessage>
			)}
		</KbModal>
	);
};

export default DictionaryTranslationForm;
