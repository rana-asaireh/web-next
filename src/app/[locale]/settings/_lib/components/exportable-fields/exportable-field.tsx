import {KbInputsRenderer, KbTruncatedText} from '@bloovo/web-core/ui';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {Card, Flex, Group, Text} from '@mantine/core';
import {IExportableField} from '@settings/_lib/models/exportable-fields.interface';
import {getExportableFieldSchema} from '@settings/_lib/utils/exportable-fields';
import {useLocale, useTranslations} from 'next-intl';
import {ReactNode} from 'react';
import ExportableFieldActions from './exportable-field-actions';

const ExportableField = ({
	field,
	withActions,
	dragHandle,
	setIncludedList
}: {
	field: IExportableField;
	withActions: boolean;
	dragHandle?: ReactNode;
	setIncludedList?: React.Dispatch<React.SetStateAction<IExportableField[]>>;
}): ReactNode => {
	const t = useTranslations('exportable_fields');
	const locale = useLocale();
	const {_id, name, is_exportable, extra, index} = field;
	const exportableFieldSchema = getExportableFieldSchema({fieldId: _id});
	const fieldName = extra ? name : getFieldTranslation({field, locale});

	return (
		<Card radius="sm" px="lg" mih="52px">
			<Flex align="center" justify="space-between">
				<Group w={withActions ? '60%' : '100%'} wrap="nowrap">
					<Group gap="sm" wrap="nowrap">
						<KbInputsRenderer inputSchema={exportableFieldSchema} />
						{is_exportable && <Text>{index}</Text>}
					</Group>
					<KbTruncatedText
						tooltipText={`${fieldName}${extra ? ` (${t('extra_field')})` : ''}`}
						textSchema={{px: is_exportable ? 'lg' : '0'}}
					>
						{fieldName}
						{extra && (
							<sup
								style={{
									color: 'var(--mantine-color-info-2)',
									fontSize: '10px'
								}}
							>
								* {t('extra_field')}
							</sup>
						)}
					</KbTruncatedText>
				</Group>

				<Flex align="center" gap="sm">
					{withActions && (
						<ExportableFieldActions
							field={field}
							setIncludedList={setIncludedList}
						/>
					)}
					{dragHandle}
				</Flex>
			</Flex>
		</Card>
	);
};

export default ExportableField;
