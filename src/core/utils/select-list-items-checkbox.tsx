import {InputSchema} from '@core/ui/components/models/input-base.type';
import {INPUT_TYPE} from '@core/constants/inputs.constant';
import {Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';

export const getSelectListItemsCheckboxSchema = ({
	t
}: {
	t: (_key: string) => string;
}): InputSchema => {
	return {
		inputType: INPUT_TYPE.CHECKBOX,
		name: `selectFirstPage`,
		radius: 'xs',
		size: 'xs',
		options: [
			{
				id: `selectFirstPage`,
				label: (
					<Text inherit fz="md" c={LAYOUT_COLORS.SUB_HEADING}>
						{t('select_current_page')}
					</Text>
				),
				value: 'selectFirstPage'
			}
		]
	};
};

export const getSelectAllListItemsPagesCheckboxSchema = ({
	t
}: {
	t: (_key: string) => string;
}): InputSchema => {
	return {
		inputType: INPUT_TYPE.CHECKBOX,
		name: `selectAllPages`,
		radius: 'xs',
		size: 'xs',
		options: [
			{
				id: `selectAllPages`,
				label: (
					<Text inherit fz="md" c={LAYOUT_COLORS.SUB_HEADING}>
						{t('select_all_pages')}
					</Text>
				),
				value: 'selectAllPages'
			}
		]
	};
};
