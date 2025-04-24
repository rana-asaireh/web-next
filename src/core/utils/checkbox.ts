import {FlexDirection} from '@core/ui/components/models/input-base.type';

export const getStandardCheckboxSpan = ({
	span,
	direction
}: {
	span?: number | object;
	direction?: FlexDirection;
}): number | 'content' | 'auto' | object => {
	if (span) {
		return span;
	}
	if (direction === 'row') {
		return 'content';
	}

	return 12;
};
